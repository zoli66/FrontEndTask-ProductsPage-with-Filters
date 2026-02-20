import { Alert, AlertTitle, Button } from "@mui/material";
import { Refresh as RefreshIcon } from "@mui/icons-material";

interface ErrorAlertProps {
  error: any;
  onRetry?: () => void;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ error, onRetry }) => {
  const getErrorMessage = () => {
    if (error?.data?.detail) return error.data.detail;
    if (error?.error) return error.error;
    if (error?.message) return error.message;
    return "خطایی در دریافت اطلاعات رخ داده است";
  };

  return (
    <Alert
      severity="error"
      action={
        onRetry && (
          <Button
            color="inherit"
            size="small"
            onClick={onRetry}
            startIcon={<RefreshIcon />}
          >
            تلاش مجدد
          </Button>
        )
      }
      sx={{ my: 2 }}
    >
      <AlertTitle>خطا</AlertTitle>
      {getErrorMessage()}
    </Alert>
  );
};

export default ErrorAlert;
