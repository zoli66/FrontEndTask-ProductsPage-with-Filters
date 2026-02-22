import {
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  Instagram as InstagramIcon,
  YouTube as YouTubeIcon,
  Telegram as TelegramIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Send as SendIcon,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  IconButton,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type React from "react";
import { useNavigate } from "react-router-dom";

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { text: "صفحه اصلی", path: "/" },
    { text: "بازی ها", path: "/games" },
    { text: "تخفیف ها", path: "/sales" },
    { text: "جدیدترین ها", path: "/new-releases" },
    { text: "پرفروش ترین ها", path: "/best-sellers" },
  ];

  const supportLinks = [
    { text: "درباره ما", path: "/about" },
    { text: "تماس با ما", path: "/contact" },
    { text: "سوالات متداول", path: "/faq" },
    { text: "قوانین و مقررات", path: "/terms" },
    { text: "حریم خصوصی", path: "/privacy" },
  ];

  const socialMedia = [
    {
      icon: <InstagramIcon />,
      url: "https://instagram.com",
      label: "اینستاگرام",
    },
    { icon: <TwitterIcon />, url: "https://twitter.com", label: "توییتر" },
    { icon: <FacebookIcon />, url: "https://facebook.com", label: "فیسبوک" },
    { icon: <YouTubeIcon />, url: "https://youtube.com", label: "یوتیوب" },
    { icon: <TelegramIcon />, url: "https://telegram.org", label: "تلگرام" },
  ];

  const handleNewsletterSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    alert("با موفقیت در خبرنامه عضو شدید");
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "primary.dark",
        color: "white",
        mt: "auto",
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* درباره ما */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: "bold", color: "white" }}
            >
              درباره گیم شاپ
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
              گیم‌شاپ بزرگترین فروشگاه اینترنتی بازی‌های ویدیویی در ایران است.
              ما با ارائه جدیدترین و محبوب‌ترین بازی‌ها برای تمام پلتفرم‌ها،
              تجربه خریدی لذت‌بخش را برای شما فراهم می‌کنیم.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              {socialMedia.map((social) => (
                <IconButton
                  key={social.label}
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener"
                  sx={{
                    color: "white",
                    backgroundColor: "rgba(255,255,255,0.1)",
                    "&:hover": {
                      backgroundColor: "primary.main",
                    },
                  }}
                  size="small"
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* لینک های سریع */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: "bold", color: "white" }}
            >
              لینک های سریع
            </Typography>
            <Stack spacing={1}>
              {quickLinks.map((link) => (
                <Link
                  key={link.text}
                  component="button"
                  onClick={() => navigate(link.path)}
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    "&:hover": {
                      color: "white",
                      textDecoration: "underline",
                    },
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* پشتیبانی */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: "bold", color: "white" }}
            >
              پشتیبانی
            </Typography>
            <Stack spacing={1}>
              {supportLinks.map((link) => (
                <Link
                  key={link.text}
                  component="button"
                  onClick={() => navigate(link.path)}
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    "&:hover": {
                      color: "white",
                      textDecoration: "underline",
                    },
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* اطلاعات تماس و خبرنامه */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{ fontWeight: "bold", color: "white" }}
            >
              ارتباط با ما
            </Typography>

            <Stack spacing={2} sx={{ mb: 3 }}>
              <Box display="flex" alignItems="center" gap={1}>
                <LocationIcon sx={{ color: "primary.light" }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  تهران، خیابان ولیعصر، خیابان شهید بهشتی، پلاک 123
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" gap={1}>
                <PhoneIcon sx={{ color: "primary.light" }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  021-12345678
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" gap={1}>
                <EmailIcon sx={{ color: "primary.light" }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  info@gameshop.ir
                </Typography>
              </Box>
            </Stack>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: "bold" }}
            >
              عضویت در خبرنامه
            </Typography>
            <Paper
              component="form"
              onSubmit={handleNewsletterSubmit}
              sx={{
                p: "2px 4px",
                display: "flex",
                alignItems: "center",
                backgroundColor: "rgba(255,255,255,0.1)",
              }}
            >
              <TextField
                placeholder="ایمیل خود را وارد کنید"
                variant="standard"
                size="small"
                sx={{
                  ml: 1,
                  flex: 1,
                  "& .MuiInputBase-input": {
                    color: "white",
                  },
                  "& .MuiInput-underline:before": {
                    borderBottomColor: "rgba(255,255,255,0.3)",
                  },
                }}
                slotProps={{
                  input: {
                    disableUnderline: true,
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                size="small"
                endIcon={<SendIcon />}
                sx={{ m: "2px" }}
              >
                عضویت
              </Button>
            </Paper>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, backgroundColor: "rgba(255,255,255,0.2" }} />

        {/* کپی رایت */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
        >
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            @ {currentYear} گیم شاپ. تمامی حقوق محفوظ است.
          </Typography>
          <Box display="flex" gap={2}>
            <Link
              href="#"
              color="inherit"
              sx={{ opacity: 0.7, "&:hover": { opacity: 1 } }}
            >
              قوانین و مقررات
            </Link>
            <Link
              href="#"
              color="inherit"
              sx={{ opacity: 0.7, "&:hover": { opacity: 1 } }}
            >
              حریم خصوصی
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
