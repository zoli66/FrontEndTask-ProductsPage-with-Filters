import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import {
  Box,
  Pagination as MuiPagination,
  PaginationItem,
} from "@mui/material";

interface PaginationProps {
  currentPage: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalCount,
  pageSize,
  onPageChange,
  siblingCount = 1,
}) => {
  const totalPages = Math.ceil(totalCount / pageSize);

  if (totalPages <= 1) return null;

  return (
    <Box display="flex" justifyContent="center" sx={{ mt: 6, mb: 4 }}>
      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => onPageChange(page)}
        color="primary"
        size="large"
        siblingCount={siblingCount}
        boundaryCount={1}
        renderItem={(item) => (
          <PaginationItem
            slots={{
              previous: KeyboardArrowRight,
              next: KeyboardArrowLeft,
            }}
            {...item}
          />
        )}
      />
    </Box>
  );
};

export default Pagination;
