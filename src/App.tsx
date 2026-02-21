import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { faIR } from "@mui/material/locale";
import { CssBaseline } from "@mui/material";
import AppRouter from "./routes/AppRouter";

function App() {
  const theme = createTheme({
    direction: "rtl",
    typography: {
      fontFamily: "IRANSans, Vazir, Roboto, sans-serif",
    },
    palette: {
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: "#dc004e",
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: "#f5f5f5",
          },
        },
      },
    },
  });

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={faIR}>
          <CssBaseline />
          <AppRouter />
        </LocalizationProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
