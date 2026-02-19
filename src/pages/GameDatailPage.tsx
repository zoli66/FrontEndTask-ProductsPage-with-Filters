import {
  Star as StarIcon,
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  Games as GamesIcon,
  Language as LanguageIcon,
  Reddit as RedditIcon,
  ArrowBack as ArrowBackIcon,
  ShoppingCart as CartIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardMedia,
  Container,
  IconButton,
  Link,
  Paper,
  Typography,
  Grid,
  Tooltip,
  Rating,
  Chip,
  Stack,
  Tabs,
  Tab,
} from "@mui/material";
import { useState, type JSX } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetGameDetailsQuery,
  useGetGameScreenshotsQuery,
  useGetGameTrailersQuery,
  useGetSimilarGamesQuery,
} from "../features/games/gamesApi";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

const GameDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const gameId = parseInt(id || "0");

  const [tabValue, setTabValue] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // دریافت داده های بازی
  const {
    data: game,
    isLoading: gameLoading,
    error: gameError,
  } = useGetGameDetailsQuery(gameId);

  const { data: similarGames } = useGetSimilarGamesQuery(
    { id: gameId, page: 1 },
    { skip: !gameId },
  );

  const { data: screenShots } = useGetGameScreenshotsQuery(gameId, {
    skip: !gameId,
  });

  const { data: trailers } = useGetGameTrailersQuery(gameId, { skip: !gameId });

  if (gameLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <LoadingSkeleton type="detail" />
      </Container>
    );
  }

  if (gameError || !game) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => navigate(-1)}>
              بازگشت
            </Button>
          }
        >
          خطا در دریافت اطلاعات بازی
        </Alert>
      </Container>
    );
  }

  const getPlatformIcon = (platformName: string) => {
    const icons: { [key: string]: JSX.Element } = {
      pc: <GamesIcon />,
      playStation: <GamesIcon />,
      xbox: <GamesIcon />,
      nintendo: <GamesIcon />,
      ios: <GamesIcon />,
      android: <GamesIcon />,
    };
    return icons[platformName.toLowerCase()] || <GamesIcon />;
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return "success";
    if (rating >= 3) return "warning";
    return "error";
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* مسیر راهنما */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          color="inherit"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          خانه
        </Link>
        <Link
          color="inherit"
          href="/games"
          onClick={(e) => {
            e.preventDefault();
            navigate("/games");
          }}
        >
          بازی ها
        </Link>
        <Typography color="textPrimary">{game.name}</Typography>
      </Breadcrumbs>

      {/* دکمه بازگشت */}
      <IconButton onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        <ArrowBackIcon />
        بازگشت
      </IconButton>

      {/* بخش اصلی اطلاعات بازی */}
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3, mb: 4 }}>
        <Grid container spacing={4}>
          {/* تصویر بازی */}
          {/* <Grid item xs={12} mb={5}> */}
          <Grid size={12} mb={5}>
            <Card elevation={4}>
              <CardMedia
                component="img"
                image={game.background_image || "placeholder-game.jpg"}
                alt={game.name}
                sx={{
                  width: "100%",
                  height: "auto",
                  maxHeight: 500,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
            </Card>
          </Grid>

          {/* اطلاعات اصلی */}
          <Grid size={12} mb={7}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Typography variant="h3" component="h1" gutterBottom>
                {game.name}
              </Typography>
              <Box display="flex" gap={1}>
                <Tooltip
                  title={
                    isFavorite ? "افزودن به علاقمندی ها" : "حذف از علاقمندی ها"
                  }
                >
                  <IconButton
                    onClick={() => setIsFavorite(!isFavorite)}
                    color={isFavorite ? "error" : "default"}
                  >
                    {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Tooltip>
                <Tooltip title="اشتراک گذاری">
                  <IconButton>
                    <ShareIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* امتیازات */}
            <Box
              display="flex"
              alignItems="center"
              gap={3}
              mb={3}
              flexWrap="wrap"
            >
              <Box display="flex" alignItems="center">
                <Rating
                  value={game.rating}
                  precision={0.5}
                  readOnly
                  size="large"
                />
                <Typography variant="h6" color="textSecondary" sx={{ ml: 1 }}>
                  ({game.rating})
                </Typography>
              </Box>

              {game.metacritic > 0 && (
                <Chip
                  label={`متاکریتیک: ${game.metacritic}`}
                  color={
                    game.metacritic >= 75
                      ? "success"
                      : game.metacritic >= 50
                        ? "warning"
                        : "error"
                  }
                  size="medium"
                  sx={{ fontSize: "1.1rem", fontWeight: "bold" }}
                />
              )}
            </Box>

            {/* اطلاعات اصلی */}
            <Stack spacing={2} mb={3}>
              <Box display="flex" alignItems="center" gap={2}>
                <CalendarIcon color="action" />
                <Typography variant="body1">
                  مدت زمان بازی: {game.playtime} ساعت
                </Typography>
              </Box>

              {game.website && (
                <Box display="flex" alignItems="center" gap={2}>
                  <LanguageIcon color="action" />
                  <Link href={game.website} target="_blank" rel="noopener">
                    وبسایت رسمی
                  </Link>
                </Box>
              )}

              {game.reddit_url && (
                <Box display="flex" alignItems="center" gap={2}>
                  <RedditIcon color="action" />
                  <Link href={game.reddit_url} target="_blank" rel="noopener">
                    انجمن Reddit
                  </Link>
                </Box>
              )}
            </Stack>

            {/* ژانرها */}
            <Box mb={3}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                ژانرها
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {game.genres.map((genre) => (
                  <Chip
                    key={genre.id}
                    label={genre.name}
                    color="primary"
                    variant="outlined"
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Stack>
            </Box>

            {/* پلتفرم ها */}
            <Box mb={3}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                پلتفرم های موجود
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {game.platforms.map((platform) => (
                  <Chip
                    key={platform.platform.id}
                    icon={getPlatformIcon(platform.platform.slug)}
                    label={platform.platform.name}
                    variant="outlined"
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Stack>
            </Box>

            {/* دکمه های اقدام */}
            <Stack direction="row" spacing={2} mt={4}>
              <Button
                variant="contained"
                size="large"
                startIcon={<CartIcon />}
                fullWidth
              >
                افزودن به سبد خرید
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<DownloadIcon />}
                fullWidth
              >
                دانلود
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* تب های اطلاعات */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, v) => setTabValue(v)}
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Tab label="توضیحات" />
          <Tab label="اسکرین شات ها" />
          <Tab label="ویدیوها" />
          <Tab label="سیستم مورد نیاز" />
          <Tab label="بازی های مشابه" />
        </Tabs>

        {/* تب توضیحات */}
        <TabPanel value={tabValue} index={0}>
          <Grid container spacing={2}>
            {screenShots?.results.map((screenshot) => (
              <Grid item xs={12} sm={6} md={4} key={screenshot.id}>
                <Card>
                  <CardMedia
                    component="img"
                    image={screenshot.image}
                    alt={`screenshot-${screenshot.id}`}
                    sx={{ height: 200, objectFit: "cover", cursor: "pointer" }}
                    onClick={() => window.open(screenshot.image, "_blank")}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </TabPanel>

        {/* تب ویدیوها */}
      </Paper>
    </Container>
  );
};
