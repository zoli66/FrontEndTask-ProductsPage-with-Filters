import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import {
  Badge,
  Box,
  CircularProgress,
  Container,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
  useTheme,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButton,
  Drawer,
  Fab,
} from "@mui/material";
// import FormControl from "@mui/material/FormControl";
// import InputLabel from "@mui/material/InputLabel";
// import Select from "@mui/material/Select";
// import MenuItem from "@mui/material/MenuItem";
import { useAppDispatch, useAppSselector } from "../hooks/reduxHooks";
import { useEffect, useState } from "react";
import {
  useGetGamesQuery,
  useGetGenresQuery,
  useGetPlatformsQuery,
} from "../features/games/gamesApi";
import {
  setCurrentPage,
  setOrdering,
  setSearchQuery,
  setViewMode,
} from "../features/games/gamesSlice";
import GameFilters from "../components/games/GameFilters";
import ErrorAlert from "../components/common/ErrorAlert";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import GameCard from "../components/games/GameCard";
import Pagination from "../components/common/Pagination";

const ProductsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const dispatch = useAppDispatch();

  const [searchInput, setSearchInput] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(!isMobile);

  const {
    searchQuery,
    currentPage,
    selectedGenres,
    selectedPlatforms,
    selectedTags,
    dateRange,
    metacriticRange,
    ordering,
    viewMode,
  } = useAppSselector((state) => state.games);

  // ساخت پارامترهای فیلتر
  const getFilterParams = () => {
    const params: any = {
      page: currentPage,
      ordering,
    };

    if (searchQuery) params.search = searchQuery;
    if (selectedGenres.length) params.genres = selectedGenres.join(",");
    if (selectedPlatforms.length)
      params.platforms = selectedPlatforms.join(",");
    if (selectedTags.length) params.tags = selectedTags.join(",");

    if (dateRange.start && dateRange.end) {
      params.dates = `${dateRange.start},${dateRange.end}`;
    }

    if (metacriticRange[0] > 0 || metacriticRange[1] < 100) {
      params.metacritic = `${metacriticRange[0]},${metacriticRange[1]}`;
    }

    return params;
  };

  const {
    data: gamesData,
    isLoading,
    error,
    isFetching,
    refetch,
  } = useGetGamesQuery(getFilterParams());

  // دریافت داده های فیلتر
  //const { data: genresData } = useGetGenresQuery();
  //const { data: platformsData } = useGetPlatformsQuery();

  // Debounce برای جستجو
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearchQuery(searchInput));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, dispatch]);

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewModeChange = (
    event: React.MouseEvent<HTMLElement>,
    newMode: "grid" | "list" | null,
  ) => {
    if (newMode) {
      dispatch(setViewMode(newMode));
    }
  };

  const activeFiltersCount =
    selectedGenres.length +
    selectedPlatforms.length +
    selectedTags.length +
    (dateRange.start || dateRange.end ? 1 : 0) +
    (metacriticRange[0] > 0 || metacriticRange[1] < 100 ? 1 : 0);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* هدر و جستجو */}
      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" component="h1" gutterBottom={isMobile}>
              فروشگاه بازی های ویدیویی
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box display="flex" gap={2}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="جستجوی بازی ها..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    endAdornment: isFetching && (
                      <InputAdornment position="end">
                        <CircularProgress size={20} />
                      </InputAdornment>
                    ),
                  },
                }}
                size="small"
              />
              {!filtersOpen && (
                <Badge badgeContent={activeFiltersCount} color="primary">
                  <IconButton
                    color="primary"
                    onClick={() => setFiltersOpen(true)}
                    sx={{ border: 1, borderColor: "divider" }}
                  >
                    <FilterIcon />
                  </IconButton>
                </Badge>
              )}
            </Box>
          </Grid>
        </Grid>

        {/* نوار ابزار */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mt={2}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>مرتب سازی</InputLabel>
              <Select
                value={ordering}
                label="مرتب سازی"
                onChange={(e) => dispatch(setOrdering(e.target.value))}
              >
                <MenuItem value="-rating">محبوب ترین</MenuItem>
                <MenuItem value="rating">کمترین امتیاز</MenuItem>
                <MenuItem value="-released">جدیدترین</MenuItem>
                <MenuItem value="released">قدیمی ترین</MenuItem>
                <MenuItem value="-metacritic">بالاترین متاکریتیک</MenuItem>
                <MenuItem value="metacritic">پایین ترین متاکریتیک</MenuItem>
                <MenuItem value="name">نام (صعودی)</MenuItem>
                <MenuItem value="-name">نام (نزولی)</MenuItem>
              </Select>
            </FormControl>

            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewModeChange}
              size="small"
            >
              <ToggleButton value="grid">
                <GridViewIcon />
              </ToggleButton>
              <ToggleButton value="list">
                <ListViewIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          <Typography variant="body2" color="textSecondary">
            {gamesData?.count.toLocaleString()} بازی
          </Typography>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* فیلترها (دسکتاپ) */}
        {!isMobile && filtersOpen && (
          <Grid size={{ xs: 12, md: 3 }}>
            <GameFilters onClose={() => setFiltersOpen(false)} />
          </Grid>
        )}

        {/* لیست بازی ها */}
        <Grid size={{ xs: 12, md: filtersOpen ? 9 : 12 }}>
          {error ? (
            <ErrorAlert error={error} onRetry={refetch} />
          ) : isLoading ? (
            <LoadingSkeleton type={viewMode === "grid" ? "grid" : "list"} />
          ) : (
            <>
              <Grid container spacing={3}>
                {gamesData?.results.map((game) => (
                  <Grid
                    key={game.id}
                    size={{
                      xs: 12,
                      sm: viewMode === "grid" ? 6 : 12,
                      md: viewMode === "grid" ? (filtersOpen ? 4 : 3) : 12,
                      lg: viewMode === "grid" ? (filtersOpen ? 4 : 2.4) : 12,
                    }}
                  >
                    <GameCard game={game} viewMode={viewMode} />
                  </Grid>
                ))}
              </Grid>

              {gamesData?.results.length === 0 && (
                <Box textAlign="center" py={8}>
                  <Typography variant="h6" color="textSecondary" gutterBottom>
                    هیچ بازی ای با این مشخصات یافت نشد
                  </Typography>
                </Box>
              )}

              {gamesData && gamesData.count > 0 && (
                <Pagination
                  currentPage={currentPage}
                  totalCount={gamesData.count}
                  pageSize={20}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </Grid>
      </Grid>

      {/* Drawer فیلترها برای موبایل */}
      <Drawer
        anchor="right"
        open={isMobile && filtersOpen}
        onClose={() => setFiltersOpen(false)}
        slotProps={{
          paper: {
            sx: { width: "90%", maxWidth: 400 },
          },
        }}
      >
        <Box p={2}>
          {/* <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography variant="h6">فیلترها</Typography>
            <IconButton onClick={() => setFiltersOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box> */}
          <GameFilters onClose={() => setFiltersOpen(false)} />
        </Box>
      </Drawer>

      {/* دکمه شناور فیلتر برای موبایل */}
      {isMobile && !filtersOpen && (
        <Fab
          color="primary"
          sx={{ position: "fixed", bottom: 16, right: 16 }}
          onClick={() => setFiltersOpen(true)}
        >
          <Badge badgeContent={activeFiltersCount} color="error">
            <FilterIcon />
          </Badge>
        </Fab>
      )}
    </Container>
  );
};

export default ProductsPage;
