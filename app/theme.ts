"use client";
// 📁 src/theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#E50613", // สีหลัก
    },
    secondary: {
      main: "#000000", // สีรอง
    },
    background: {
      default: "#ffffff",
    },
  },
  typography: {
    fontFamily: "'Line Seed Sans TH', 'Geist', sans-serif",
  },
});

export default theme;
