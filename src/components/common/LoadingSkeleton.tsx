import { Box, Grid, Paper, Skeleton } from "@mui/material";

interface LoadingSkeletonProps {
  type?: "grid" | "list" | "detail";
  count?: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  type = "grid",
  count = 8,
}) => {
  if (type === "detail") {
    return (
      <Paper elevation={3} sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Skeleton variant="rectangular" height={400} />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Skeleton variant="text" height={60} />
            <Box display="flex" gap={2} mt={2}>
              <Skeleton variant="rounded" width={100} height={32} />
              <Skeleton variant="rounded" width={100} height={32} />
            </Box>
            <Box mt={3}>
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} variant="text" height={40} />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Paper>
    );
  }
  return (
    <Grid container spacing={3}>
      {[...Array(count)].map((_, index) => (
        <Grid
          key={index}
          size={{
            xs: 12,
            sm: type === "grid" ? 6 : 12,
            md: type === "grid" ? 4 : 12,
            lg: type === "grid" ? 3 : 12,
          }}
        >
          <Paper elevation={2} sx={{ p: 2 }}>
            <Skeleton
              variant="rectangular"
              height={type === "grid" ? 200 : 150}
            />
            <Skeleton variant="text" height={40} />
            <Skeleton variant="text" width="60%" />
            <Box display="flex" gap={1} mt={2}>
              <Skeleton variant="rounded" width={60} height={24} />
              <Skeleton variant="rounded" width={60} height={24} />
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default LoadingSkeleton;
