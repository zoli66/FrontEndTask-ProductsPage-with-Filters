import {
  FilterList as FilterIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Clear as ClearIcon,
} from "@mui/icons-material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useAppDispatch, useAppSselector } from "../../hooks/reduxHooks";
import { useState } from "react";
import {
  useGetGenresQuery,
  useGetPlatformsQuery,
  useGetTagsQuery,
} from "../../features/games/gamesApi";
import {
  clearFilters,
  setDateRange,
  setMetacriticRange,
  toggleGenre,
  togglePlatform,
  toggleTag,
} from "../../features/games/gamesSlice";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Collapse,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  Slider,
  Stack,
  Typography,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";
import { DatePicker } from "@mui/x-date-pickers";

interface GameFiltersProps {
  onClose?: () => void;
}

const GameFilters: React.FC<GameFiltersProps> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const {
    selectedGenres,
    selectedPlatforms,
    selectedTags,
    dateRange,
    metacriticRange,
  } = useAppSselector((state) => state.games);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [localDateRange, setLocalDateRange] = useState({
    start: dateRange.start,
    end: dateRange.end,
  });

  // دریافت داده های فیلتر
  const { data: genresData } = useGetGenresQuery();
  const { data: platformsData } = useGetPlatformsQuery();
  const { data: tagsData } = useGetTagsQuery();

  const handleMetacriticChange = (
    event: Event,
    newValue: number | number[],
  ) => {
    dispatch(setMetacriticRange(newValue as [number, number]));
  };

  const handleDateRangeApply = () => {
    dispatch(setDateRange(localDateRange));
  };

  const handleClearDateRange = () => {
    setLocalDateRange({ start: null, end: null });
    dispatch(setDateRange({ start: null, end: null }));
  };

  const handleClearAll = () => {
    dispatch(clearFilters());
    setLocalDateRange({ start: null, end: null });
  };

  const activeFiltersCount =
    selectedGenres.length +
    selectedPlatforms.length +
    selectedTags.length +
    (dateRange.start || dateRange.end ? 1 : 0) +
    (metacriticRange[0] > 0 || metacriticRange[1] < 100 ? 1 : 0);

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2, pt: 0 }}>
      {onClose && (
        <IconButton size="small" onClick={onClose}>
          <ClearIcon />
        </IconButton>
      )}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
        flexWrap="wrap"
      >
        <Box display="flex" alignItems="center" gap={1}>
          <FilterIcon color="primary" />
          <Typography variant="h6">فیلترها</Typography>
          {activeFiltersCount > 0 && (
            <Chip
              label={activeFiltersCount}
              color="primary"
              size="small"
              sx={{ borderRadius: 1 }}
            />
          )}
        </Box>
        <Box>
          {activeFiltersCount > 0 && (
            <Button
              size="small"
              color="error"
              onClick={handleClearAll}
              sx={{ mr: 1 }}
            >
              پاک کردن همه
            </Button>
          )}
        </Box>
      </Box>
      <Divider sx={{ my: 2 }} />

      {/* فیلترهای سریع*/}
      <Box mb={3}>
        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
          ژانرها
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {genresData?.results.slice(0, 8).map((genre) => (
            <Chip
              key={genre.id}
              label={genre.name}
              onClick={() => dispatch(toggleGenre(genre.id))}
              color={selectedGenres.includes(genre.id) ? "primary" : "default"}
              variant={
                selectedGenres.includes(genre.id) ? "filled" : "outlined"
              }
              sx={{ m: 0.5 }}
            />
          ))}
        </Stack>
      </Box>

      <Box mb={3}>
        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
          پلتفرم ها
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {platformsData?.results.slice(0, 6).map((platform) => (
            <Chip
              key={platform.id}
              label={platform.name}
              onClick={() => dispatch(togglePlatform(platform.id))}
              color={
                selectedPlatforms.includes(platform.id) ? "primary" : "default"
              }
              variant={
                selectedPlatforms.includes(platform.id) ? "filled" : "outlined"
              }
              sx={{ m: 0.5 }}
            />
          ))}
        </Stack>
      </Box>

      {/* دکمه فیلترهای پیشرفته */}
      <Button
        fullWidth
        variant="text"
        onClick={() => setShowAdvanced(!showAdvanced)}
        endIcon={showAdvanced ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        sx={{ mb: 2 }}
      >
        فیلترهای پیشرفته
      </Button>
      <Collapse in={showAdvanced}>
        <Box sx={{ mt: 2 }}>
          {/* محدوده متاکریتیک */}
          <Box mb={4}>
            <Typography variant="subtitle2" gutterBottom>
              امتیاز متاکریتیک
            </Typography>
            <Slider
              value={metacriticRange}
              onChange={handleMetacriticChange}
              valueLabelDisplay="auto"
              min={0}
              max={100}
              marks={[
                { value: 0, label: "0" },
                { value: 50, label: "50" },
                { value: 100, label: "100" },
              ]}
            />
            <Box display="flex" justifyContent="space-between">
              <Typography variant="caption">
                حداقل: {metacriticRange[0]}
              </Typography>
              <Typography variant="caption">
                حداکثر: {metacriticRange[1]}
              </Typography>
            </Box>
          </Box>

          {/* بازه زمانی انتشار */}
          <Box mb={4}>
            <Typography variant="subtitle2" gutterBottom>
              تاریخ انتشار
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDateFnsJalali}>
              <Stack spacing={2}>
                <DatePicker
                  label="از تاریخ"
                  value={
                    localDateRange.start ? new Date(localDateRange.start) : null
                  }
                  onChange={(date) => {
                    setLocalDateRange({
                      ...localDateRange,
                      start: date?.toISOString().split("T")[0] || null,
                    });
                  }}
                  slotProps={{ textField: { size: "small", fullWidth: true } }}
                />
                <DatePicker
                  label="تا تاریخ"
                  value={
                    localDateRange.end ? new Date(localDateRange.end) : null
                  }
                  onChange={(date) => {
                    setLocalDateRange({
                      ...localDateRange,
                      end: date?.toISOString().split("T")[0] || null,
                    });
                  }}
                  slotProps={{ textField: { size: "small", fullWidth: true } }}
                />
                <Box display="flex" gap={1}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleDateRangeApply}
                    fullWidth
                  >
                    اعمال
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={handleClearDateRange}
                    fullWidth
                  >
                    پاک کردن
                  </Button>
                </Box>
              </Stack>
            </LocalizationProvider>
          </Box>

          {/* تگ ها */}
          <Box mb={3}>
            <Typography variant="subtitle2" gutterBottom>
              تگ ها
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel>انتخاب تگ</InputLabel>
              <Select
                multiple
                value={selectedTags}
                onChange={(e) => {
                  const value = e.target.value as number[];
                  // مدیریت انتخاب و حذف تگ ها
                  const newTags = value.filter(
                    (tag) => !selectedTags.includes(tag),
                  );
                  const removedTags = selectedTags.filter(
                    (tag) => !value.includes(tag),
                  );

                  newTags.forEach((tag) => dispatch(toggleTag(tag)));
                  removedTags.forEach((tag) => dispatch(toggleTag(tag)));
                }}
                input={<OutlinedInput label="انتخاب تگ" />}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.map((id) => {
                      const tag = tagsData?.results.find((t) => t.id === id);
                      return <Chip key={id} label={tag?.name} size="small" />;
                    })}
                  </Box>
                )}
              >
                {tagsData?.results.map((tag) => (
                  <MenuItem key={tag.id} value={tag.id}>
                    <Checkbox checked={selectedTags.includes(tag.id)} />
                    <ListItemText primary={tag.name} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default GameFilters;
