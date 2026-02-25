import {
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  TrendingUp as TrendingIcon,
  NewReleases as NewIcon,
  Discount as DiscountIcon,
  SportsEsports as GameIcon,
  Computer as PcIcon,
  PhoneIphone as MobileIcon,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Paper,
  Rating,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import type React from "react";
import { useNavigate } from "react-router-dom";
import { useGetGamesQuery } from "../features/games/gamesApi";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // دریافت بازی های محبوب
  const { data: popularGames } = useGetGamesQuery({
    page: 1,
    page_size: 3,
    ordering: "-rating",
  });

  // دریافت جدیدترین بازی ها
  const { data: newGames } = useGetGamesQuery({
    page: 1,
    page_size: 3,
    ordering: "-released",
  });

  const features = [
    {
      icon: <TrendingIcon sx={{ fontSize: 40 }} />,
      title: "محبوب ترین بازی ها",
      description: "دسترسی به محبوب ترین و پرفروش ترین بازی های روز دنیا",
    },
    {
      icon: <NewIcon sx={{ fontSize: 40 }} />,
      title: "جدیدترین عناوین",
      description: "اولین نفری باشید که جدیدترین بازی ها را تجربه می کند",
    },
    {
      icon: <DiscountIcon sx={{ fontSize: 40 }} />,
      title: "تخفیف های ویژه",
      description: "بهترین قیمت ها و تخفیف های ویژه برای اعضای سایت",
    },
  ];

  const platforms = [
    { name: "PC", icon: <PcIcon />, color: "#0078D7" },
    { name: "PlayStation", icon: <GameIcon />, color: "#003791" },
    { name: "Xbox", icon: <GameIcon />, color: "#107C10" },
    { name: "Nintendo", icon: <GameIcon />, color: "#E60012" },
    { name: "Mobile", icon: <MobileIcon />, color: "#34A853" },
  ];

  const handleGameClick = (gameId: number) => {
    navigate(`/game/${gameId}`);
  };

  return (
    <Box>
      {/* هدر اصلی */}
      <Paper
        sx={{
          position: "relative",
          backgroundColor: "primary.dark",
          color: "white",
          mb: 6,
          py: { xs: 6, md: 10 },
          borderRadius: 0,
          backgroundImage: "linear-gradient(135deg, #667eea 0%, #a2d4d4 100%)",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant={isMobile ? "h3" : "h2"}
                component="h1"
                gutterBottom
                sx={{ fontWeight: 700 }}
              >
                دنیای بازی های ویدیویی
              </Typography>
              <Typography
                variant="h6"
                component="p"
                sx={{ opacity: 0.9, mb: 4 }}
              >
                بزرگترین مرجع خرید و دانلود بازی‌های ویدیویی با بهترین قیمت و
                کیفیت. بیش از ۵۰۰,۰۰۰ بازی برای تمام پلتفرم‌ها.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  color="secondary"
                  onClick={() => navigate("/games")}
                  endIcon={<ArrowBackIcon />}
                >
                  مشاهده بازی ها
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    color: "white",
                    borderColor: "white",
                    "&:hover": {
                      borderColor: "white",
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                  onClick={() => navigate("/sales")}
                >
                  تخفیف های ویژه
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="img"
                src="https://media.rawg.io/media/games/b51/b51c3649322ac0de9dfbe83435eda449.jpg"
                alt="Gaming"
                sx={{
                  width: "100%",
                  maxWidth: 500,
                  display: "block",
                  margin: "auto",
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Paper>

      {/* ویژگی ها */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography
          variant="h4"
          component="h2"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700, mb: 4 }}
        >
          چرا گیم شاپ
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  textAlign: "center",
                  height: "100%",
                  transition: "transform 0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <Box sx={{ color: "primary.main", mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* پلتفرم ها */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography
          variant="h4"
          component="h2"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700, mb: 4 }}
        >
          پلتفرم های پشتیبانی شده
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
        >
          {platforms.map((platform) => (
            <Chip
              key={platform.name}
              icon={platform.icon}
              label={platform.name}
              onClick={() => navigate(`/games?platform=${platform.name}`)}
              sx={{
                py: 3,
                px: 2,
                fontSize: "1.1rem",
                backgroundColor: platform.color,
                color: "white",
                "& .MuiChip-icon": {
                  color: "white",
                },
                "&:hover": { opacity: 0.9 },
              }}
            />
          ))}
        </Stack>
      </Container>

      {/* بازی های محبوب */}
      {popularGames && popularGames.results.length > 0 && (
        <Container maxWidth="lg" sx={{ mb: 8 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={4}
          >
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
              محبوب ترین بازی ها
            </Typography>
            <Button
              color="primary"
              onClick={() => navigate("/games?ordering=-rating")}
              endIcon={<ArrowBackIcon />}
            >
              مشاهده همه
            </Button>
          </Box>
          <Grid container spacing={3}>
            {popularGames.results.map((game) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={game.id}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    cursor: "pointer",
                    transition: "transform 0.3s",
                    "&:hover": {
                      transform: "scale(1.02)",
                    },
                  }}
                  onClick={() => handleGameClick(game.id)}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={game.background_image || "/placeholder-game.jpg"}
                    alt={game.name}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h3" noWrap>
                      {game.name}
                    </Typography>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Rating
                        value={game.rating}
                        precision={0.1}
                        readOnly
                        size="small"
                      />
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        sx={{ ml: 1 }}
                      >
                        ({game.rating})
                      </Typography>
                    </Box>
                    <Box display="flex" gap={0.5} flexWrap="wrap">
                      {game.genres.slice(0, 2).map((genre) => (
                        <Chip
                          key={genre.id}
                          label={genre.name}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary" fullWidth>
                      مشاهده جزییات
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      )}

      {/* جدیدترین بازی ها */}
      {newGames && newGames.results.length > 0 && (
        <Container maxWidth="lg" sx={{ mb: 8 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={4}
          >
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
              جدیدترین بازی ها
            </Typography>
            <Button
              color="primary"
              onClick={() => navigate("/games?ordering=-released")}
              endIcon={<ArrowBackIcon />}
            >
              مشاهده همه
            </Button>
          </Box>
          <Grid container spacing={3}>
            {newGames.results.map((game) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={game.id}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    cursor: "pointer",
                    transition: "transform 0.3s",
                    "&:hover": {
                      transform: "scale(1.02)",
                    },
                  }}
                  onClick={() => handleGameClick(game.id)}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={game.background_image || "/placeholder-game.jpg"}
                    alt={game.name}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h3" noWrap>
                      {game.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      gutterBottom
                    >
                      انتشار:{" "}
                      {new Date(game.released).toLocaleDateString("fa-IR")}
                    </Typography>
                    <Box display="flex" gap={0.5} flexWrap="wrap">
                      {game.platforms.slice(0, 3).map((p) => (
                        <Chip
                          key={p.platform.id}
                          label={p.platform.name}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary" fullWidth>
                      مشاهده جزییات
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      )}

      {/* بخش عضویت */}
      <Paper
        sx={{
          backgroundColor: "rgb(104, 202, 181)",
          color: "white",
          py: 6,
          borderRadius: 0,
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            به جمع گیمرها بپیوندید!
          </Typography>
          <Typography variant="h6" component="p" sx={{ opacity: 0.9, mb: 4 }}>
            با عضویت در خبرنامه، اولین نفری باشید که از تخفیف ها و بازی های جدید
            باخبر می شوید.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              variant="contained"
              size="large"
              color="primary"
              sx={{ minWidth: 200 }}
              onClick={() => navigate("/register")}
            >
              ثبت نام
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                color: "white",
                borderColor: "white",
                minWidth: 200,
                "&:hover": {
                  borderColor: "white",
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}
              onClick={() => navigate("/games")}
            >
              مرور بازی ها
            </Button>
          </Stack>
        </Container>
      </Paper>
    </Box>
  );
};

export default HomePage;
