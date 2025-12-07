"use client"
import { createTheme } from "@mui/material/styles"

const theme = createTheme({
  typography: {
    // กำหนดฟอนต์ ถ้ามี variable font
    fontFamily: "lineSeedSansTH, sans-serif",
  },
  // กำหนด palette, components overrides ฯลฯ
})

export default theme
