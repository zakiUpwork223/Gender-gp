import React, { ReactNode, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  CssBaseline,
  useTheme,
  useMediaQuery,
  Box,
} from "@mui/material";

// Icons
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

// SVG assets
import BrandLogo from "../../assets/svgs/logo.svg";
import ArrowDown from "../../assets/svgs/down-arrow.svg";
import ProfileIcon from "../../assets/svgs/profile-icon.svg";

import SideBar from "../SideBar/SideBar";

const drawerWidth = 255;

interface LayoutProps {
  children: ReactNode;
  headerText?: ReactNode;
}

const Layout = ({ children, headerText }: LayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar
        sx={{
          boxShadow: "none !important",
          width: { sm: "calc(100vw - 230px)" },
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            height: "84px",
            bgcolor:"#F9F9F9"
          }}
        >
          <Box width="100%" sx= {{display : {xl : "inline", lg : "inline", md : "inline", sm : "inline", xs : "none"}}}>{headerText}</Box>
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuRoundedIcon sx={{ color: "#F24769", fontSize: "35px" }} />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: "230px", lg: "255px" }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          variant={isMobile ? "temporary" : "permanent"}
          open={isMobile ? mobileOpen : true}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            "& .MuiDrawer-paper": {
              width: { xs: "230px", lg: "255px" },
              boxSizing: "border-box",
            },
          }}
        >
          <SideBar />
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: {
            md: "calc(100vw - 270px)",
            sm: "calc(100vw - 60px)",
            xs: "calc(100vw - 40px)",
          },
          height: { xs: "calc(100vh - 84px)" },
          mt: "84px",
          overflowY: "auto",
          "&::-webkit-scrollbar": {
            display: "none",
          },
          bgcolor:"#F9F9F9"
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
