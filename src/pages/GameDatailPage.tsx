import {
  CalendarToday as CalendarIcon,
  AccessTime as AccessTimeIcon,
  Language as LanguageIcon,
  Reddit as RedditIcon,
  ArrowBack as ArrowBackIcon,
  ShoppingCart as CartIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  Computer as ComputerIcon,
  SportsEsports as SportsEsportsIcon,
  PhoneIphone as PhoneIphoneIcon,
} from "@mui/icons-material";
import {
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
  useTheme,
  useMediaQuery,
  Divider,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useGetGameDetailsQuery,
  useGetGameScreenshotsQuery,
  useGetGameTrailersQuery,
  useGetSimilarGamesQuery,
} from "../features/games/gamesApi";
import GameCard from "../components/games/GameCard";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import ErrorAlert from "../components/common/ErrorAlert";

interface Trailer {
  id: number;
  name: string;
  preview: string;
  data: {
    480?: string;
    max?: string;
  };
}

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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [tabValue, setTabValue] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // دریافت داده های بازی
  const {
    data: game,
    isLoading: gameLoading,
    error: gameError,
    refetch: refetchGame,
  } = useGetGameDetailsQuery(gameId, { skip: !gameId });

  const { data: similarGames, isLoading: similarLoading } =
    useGetSimilarGamesQuery({ id: gameId }, { skip: !gameId });
  console.log(similarGames);

  const { data: screenShots } = useGetGameScreenshotsQuery(gameId, {
    skip: !gameId,
  });

  const { data: trailers, isLoading: trailersLoading } =
    useGetGameTrailersQuery(gameId, { skip: !gameId });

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
        <ErrorAlert
          error={gameError || "خطا در دریافت اطلاعات بازی"}
          onRetry={refetchGame}
        />
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mt: 2 }}
        >
          بازگشت به صفحه قبل
        </Button>
      </Container>
    );
  }

  const getPlatformIcon = (platformSlug: string) => {
    const iconProps = { sx: { mr: 1 } };
    if (platformSlug.includes("pc")) {
      return <ComputerIcon {...iconProps} />;
    } else if (
      platformSlug.includes("playstation") ||
      platformSlug.includes("xbox")
    ) {
      return <SportsEsportsIcon {...iconProps} />;
    } else if (
      platformSlug.includes("ios") ||
      platformSlug.includes("android")
    ) {
      return <PhoneIphoneIcon {...iconProps} />;
    }
    return <SportsEsportsIcon {...iconProps} />;
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* مسیر راهنما */}
      <Breadcrumbs sx={{ mb: 3, fontSize: isMobile ? "0.8" : "inherit" }}>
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
        <Typography color="textPrimary" sx={{ fontSize: "inherit" }}>
          {game.name}
        </Typography>
      </Breadcrumbs>

      {/* دکمه بازگشت */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
        variant="text"
      >
        بازگشت
      </Button>

      {/* بخش اصلی اطلاعات بازی */}
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 3, mb: 4 }}>
        <Grid container spacing={4}>
          {/* تصویر بازی */}
          <Grid size={{ xs: 12, md: 5 }}>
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
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
              flexDirection={isMobile ? "column" : "row"}
              gap={isMobile ? 2 : 0}
            >
              <Typography
                variant={isMobile ? "h4" : "h3"}
                component="h1"
                gutterBottom
              >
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
                    size={isMobile ? "small" : "medium"}
                  >
                    {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Tooltip>
                <Tooltip title="اشتراک گذاری">
                  <IconButton size={isMobile ? "small" : "medium"}>
                    <ShareIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* امتیازات */}
            <Box
              display="flex"
              alignItems={isMobile ? "flex-start" : "center"}
              gap={3}
              mb={3}
              flexWrap="wrap"
              flexDirection={isMobile ? "column" : "row"}
            >
              <Box display="flex" alignItems="center">
                <Rating
                  value={game?.rating ? game.rating / 2 : 0}
                  precision={0.5}
                  readOnly
                  size={isMobile ? "medium" : "large"}
                />
                <Typography
                  variant="body1"
                  color="textSecondary"
                  sx={{ ml: 1 }}
                >
                  ({game?.rating ? game.rating.toFixed(1) : "0"})
                </Typography>
              </Box>

              {game?.metacritic
                ? game.metacritic > 0 && (
                    <Chip
                      label={`متاکریتیک: ${game.metacritic}`}
                      color={
                        game.metacritic >= 75
                          ? "success"
                          : game.metacritic >= 50
                            ? "warning"
                            : "error"
                      }
                      size={isMobile ? "small" : "medium"}
                      sx={{ fontWeight: "bold" }}
                    />
                  )
                : null}
            </Box>

            {/* اطلاعات اصلی */}
            <Stack spacing={2} mb={3}>
              <Box display="flex" alignItems="center" gap={2}>
                <CalendarIcon color="action" />
                <Typography variant="body1">
                  تاریخ انتشار:{" "}
                  {game?.released
                    ? new Date(game.released).toLocaleDateString("fa-IR")
                    : "نامشخص"}
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" gap={2}>
                <AccessTimeIcon color="action" />
                <Typography variant="body1">
                  مدت زمان بازی:{" "}
                  {game?.playtime ? `${game.playtime} ساعت` : "نامشخص"}
                </Typography>
              </Box>

              {game?.website && (
                <Box display="flex" alignItems="center" gap={2}>
                  <LanguageIcon color="action" />
                  <Link href={game.website} target="_blank" rel="noopener">
                    وبسایت رسمی
                  </Link>
                </Box>
              )}

              {game?.reddit_url && (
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
              <Box display="flex" gap={1} flexWrap="wrap">
                {game?.genres && game.genres.length > 0 ? (
                  game.genres.map((genre) => (
                    <Chip
                      key={genre.id}
                      label={genre.name}
                      color="primary"
                      variant="outlined"
                      size={isMobile ? "small" : "medium"}
                    />
                  ))
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    اطلاعاتی موجود نیست
                  </Typography>
                )}
              </Box>
            </Box>

            {/* پلتفرم ها */}
            <Box mb={3}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                پلتفرم های موجود
              </Typography>
              <Box display="flex" gap={1} flexWrap="wrap">
                {game?.platforms && game.platforms.length > 0 ? (
                  game.platforms.map((platform) => (
                    <Chip
                      key={platform.platform.id}
                      icon={getPlatformIcon(platform.platform.slug)}
                      label={platform.platform.name}
                      variant="outlined"
                      size={isMobile ? "small" : "medium"}
                    />
                  ))
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    اطلاعاتی موجود نیست
                  </Typography>
                )}
              </Box>
            </Box>

            {/* دکمه های اقدام */}
            <Stack direction={isMobile ? "column" : "row"} spacing={2} mt={4}>
              <Button
                variant="contained"
                size={isMobile ? "medium" : "large"}
                startIcon={<CartIcon />}
                fullWidth={isMobile}
              >
                افزودن به سبد خرید
              </Button>
              <Button
                variant="outlined"
                size={isMobile ? "medium" : "large"}
                startIcon={<DownloadIcon />}
                fullWidth={isMobile}
              >
                دانلود
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* تب های اطلاعات */}
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isFavorite ? "auto" : false}
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Tab label="توضیحات" />
          <Tab label={`اسکرین شات ها (${screenShots?.results?.length || 0})`} />
          <Tab label={`ویدیوها (${trailers?.results?.length || 0})`} />
          <Tab label="سیستم مورد نیاز" />
          <Tab
            label={`بازی های مشابه (${similarGames?.results?.length || 0})`}
          />
        </Tabs>

        {/* تب توضیحات */}
        <TabPanel value={tabValue} index={0}>
          <Typography variant="body1" paragraph>
            {game.description_raw || "توضیحاتی برای این بازی موجود نیست"}
          </Typography>

          {game.tags && game.tags.length > 0 && (
            <>
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" gutterBottom>
                برچسب ها
              </Typography>
              <Box display="flex" gap={1} flexWrap="wrap">
                {game.tags.slice(0, 20).map((tag) => (
                  <Chip
                    key={tag.id}
                    label={tag.name}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Box>
            </>
          )}
        </TabPanel>

        {/* تب اسکرین شات ها */}
        <TabPanel value={tabValue} index={1}>
          {screenShots?.results && screenShots.results.length > 0 ? (
            <Grid container spacing={2}>
              {screenShots.results.map((screenshot) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={screenshot.id}>
                  <Card>
                    <CardMedia
                      component="img"
                      image={screenshot.image}
                      alt={`screenshot-${screenshot.id}`}
                      sx={{
                        height: 200,
                        objectFit: "cover",
                        cursor: "pointer",
                        transition: "transform 0.3s",
                        "&:hover": {
                          transform: "scale(1.05)",
                        },
                      }}
                      onClick={() => window.open(screenshot.image, "_blank")}
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography color="textSecondary" textAlign="center" py={4}>
              اسکرین شاتی برای این بازی موجود نیست.
            </Typography>
          )}
        </TabPanel>

        {/* تب ویدیوها */}
        <TabPanel value={tabValue} index={2}>
          {trailersLoading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : trailers?.results && trailers.results.length > 0 ? (
            <Grid container spacing={3}>
              {trailers.results.map((trailer: Trailer) => (
                <Grid size={{ xs: 12, md: 6 }} key={trailer.id}>
                  <Card>
                    <CardMedia
                      component="video"
                      src={trailer.data?.max || trailer.data?.[480]}
                      poster={trailer.preview}
                      controls
                      sx={{
                        height: 240,
                        backgroundColor: "black",
                        objectFit: "contain",
                      }}
                    />
                    <Box sx={{ p: 2 }}>
                      <Typography variant="subtitle2" noWrap>
                        {trailer.name}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography color="textSecondary" textAlign="center" py={4}>
              ویدیویی برای این بازی موجود نیست.
            </Typography>
          )}
        </TabPanel>

        {/* تب سیستم مورد نیاز */}
        <TabPanel value={tabValue} index={3}>
          {game.platforms?.some((p) => p.requirements) ? (
            <Grid container spacing={4}>
              {game.platforms.map(
                ({ platform, requirements }) =>
                  requirements && (
                    <Grid size={{ xs: 12, md: 6 }} key={platform.id}>
                      <Typography variant="h6" gutterBottom>
                        {platform.name}
                      </Typography>
                      <Paper variant="outlined" sx={{ p: 2 }}>
                        {requirements.minimum && (
                          <Box mb={requirements.recommended ? 3 : 0}>
                            <Typography
                              variant="subtitle2"
                              color="primary"
                              gutterBottom
                            >
                              حداقل سیستم
                            </Typography>
                            <Typography
                              variant="body2"
                              component="pre"
                              sx={{
                                whiteSpace: "pre-wrap",
                                fontFamily: "inherit",
                                backgroundColor: "action.hover",
                                p: 1,
                                borderRadius: 1,
                              }}
                            >
                              {requirements.minimum}
                            </Typography>
                          </Box>
                        )}
                        {requirements.recommended && (
                          <Box>
                            <Typography
                              variant="subtitle2"
                              color="primary"
                              gutterBottom
                            >
                              سیستم پیشنهادی
                            </Typography>
                            <Typography
                              variant="body2"
                              component="pre"
                              sx={{
                                whiteSpace: "pre-wrap",
                                fontFamily: "inherit",
                                backgroundColor: "action.hover",
                                p: 1,
                                borderRadius: 1,
                              }}
                            >
                              {requirements.recommended}
                            </Typography>
                          </Box>
                        )}
                      </Paper>
                    </Grid>
                  ),
              )}
            </Grid>
          ) : (
            <Typography color="textSecondary" textAlign="center" py={4}>
              اطلاعات سیستم مورد نیاز برای این بازی موجود نیست.
            </Typography>
          )}
        </TabPanel>

        {/* تب بازی های مشابه */}
        <TabPanel value={tabValue} index={4}>
          {similarLoading ? (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress />
            </Box>
          ) : similarGames?.results && similarGames.results.length > 0 ? (
            <Grid container spacing={3}>
              {similarGames.results.map((similarGame) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={similarGame.id}>
                  <GameCard game={similarGame} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography color="textSecondary" textAlign="center" py={4}>
              بازی مشابهی یافت نشد
            </Typography>
          )}
        </TabPanel>
      </Paper>
    </Container>
  );
};

export default GameDetailPage;
