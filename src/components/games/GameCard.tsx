import { useNavigate } from "react-router-dom";
import type { Game } from "../../types";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Rating,
  Stack,
  Typography,
} from "@mui/material";
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  CalendarToday as CalendarIcon,
  PlayCircle as PlayIcon,
  Star as StarIcon,
} from "@mui/icons-material";

interface GameCardProps {
  game: Game;
  viewMode?: "grid" | "list";
  onFavoriteToggle?: (gameId: number) => void;
  isFavorite?: boolean;
}

const GameCard: React.FC<GameCardProps> = ({
  game,
  viewMode = "grid",
  onFavoriteToggle,
  isFavorite = false,
}) => {
  const navigate = useNavigate();
  const getMetacriticColor = (score: number) => {
    if (score >= 75) return "success";
    if (score >= 50) return "warning";
    return "error";
  };
  const handleCardClick = () => {
    navigate(`/game/${game.id}`);
  };

  if (viewMode === "list") {
    return (
      <Card sx={{ display: "flex", mb: 2, height: 200 }}>
        <CardActionArea
          onClick={handleCardClick}
          sx={{ display: "flex", flex: 1 }}
        >
          <CardMedia
            component="img"
            sx={{ width: 12, objectFit: "cover" }}
            image={game.background_image || "/placeholder-game.jpg"}
            alt={game.name}
          />
          <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <CardContent>
              <Typography variant="h6" component="h2">
                {game.name}
              </Typography>

              <Box display="flex" alignItems="center" gap={2} mt={1}>
                <Box display="flex" alignItems="center">
                  <Rating
                    value={game.rating / 2}
                    precision={0.5}
                    readOnly
                    size="small"
                  />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ ml: 1 }}
                  >
                    ({game.rating})
                  </Typography>
                </Box>

                {game.metacritic > 0 && (
                  <Chip size="small" label={`MC: ${game.metacritic}`} />
                )}
              </Box>
              <Typography variant="body2" color="text.secondary" mt={1}>
                تاریخ انتشار:{" "}
                {new Date(game.released).toLocaleDateString("fa-IR")}
              </Typography>

              <Stack direction="row" spacing={1} mt={2}>
                {game.genres.slice(0, 3).map((genre) => (
                  <Chip
                    key={genre.id}
                    label={genre.name}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Stack>
            </CardContent>
          </Box>
        </CardActionArea>

        {onFavoriteToggle && (
          <Box display="flex" alignItems="center" p={2}>
            <IconButton
              onClick={() => onFavoriteToggle(game.id)}
              color={isFavorite ? "error" : "default"}
            >
              {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Box>
        )}
      </Card>
    );
  }

  // حالت گرید
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardActionArea onClick={handleCardClick}>
        <Box position="relative">
          <CardMedia
            component="img"
            height="200"
            image={game.background_image || "/placeholder-game.jpg"}
            alt={game.name}
            sx={{ objectFit: "cover" }}
          />
          {game.metacritic > 0 && (
            <Chip
              size="small"
              label={game.metacritic}
              color={getMetacriticColor(game.metacritic)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                fontWeight: "bold",
              }}
            />
          )}
        </Box>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="h2" noWrap>
            {game.name}
          </Typography>
          <Box display="flex" alignItems="center" mb={1}>
            <Rating
              value={game.rating / 2}
              precision={0.5}
              readOnly
              size="small"
            />
            <Typography variant="body2" color="textSecondary" sx={{ ml: 1 }}>
              ({game.rating})
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
            <CalendarIcon fontSize="small" color="action" />
            <Typography variant="body2" color="textSecondary">
              {new Date(game.released).toLocaleDateString("fa-IR")}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} mt={2} flexWrap="wrap" useFlexGap>
            {game.genres.slice(0, 2).map((genre) => (
              <Chip
                key={genre.id}
                label={genre.name}
                size="small"
                variant="outlined"
              />
            ))}
            {game.genres.length > 2 && (
              <Chip label={`+${game.genres.length - 2}`} size="small" />
            )}
          </Stack>
        </CardContent>
      </CardActionArea>

      <CardActions>
        <Button
          size="small"
          color="primary"
          fullWidth
          variant="text"
          onClick={handleCardClick}
        >
          مشاهده جزییات
        </Button>

        {onFavoriteToggle && (
          <IconButton
            onClick={() => onFavoriteToggle(game.id)}
            color={isFavorite ? "error" : "default"}
          >
            {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        )}
      </CardActions>
    </Card>
  );
};

export default GameCard;
