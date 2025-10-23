import { Box, Typography } from "@mui/material";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

// SVG assets for sidebar icons
import HomeIcon from "../../assets/svgs/home-icon.svg";
import RecommendationIcon from "../../assets/svgs/recomendation-icon.svg";
import MemberIcon from "../../assets/svgs/member-icon.svg";
import TreatmentIcon from "../../assets/svgs/treatment-icon.svg";
import BloodTestIcon from "../../assets/svgs/blood-icon.svg";
import BrandLogo from "../../assets/svgs/brand-logo-black.svg";
import ActiveHomeIcon from "../../assets/svgs/active-home-icon.svg";
import ActiveTreatmentIcon from "../../assets/svgs/active-treatment-icon.svg";
import ActiveBloodIcon from "../../assets/svgs/active-blood-icon.svg";

const NavItems = [
  {
    label: "HomePage",
    link: "/",
    icon: HomeIcon,
    activeIcon: ActiveHomeIcon,
  },
  {
    label: "Treatment Recommendation",
    link: "/treatment-recommendation",
    icon: TreatmentIcon,
    activeIcon: ActiveTreatmentIcon,
  },
  {
    label: "Blood Test",
    link: "/blood-test",
    icon: BloodTestIcon,
    activeIcon: ActiveBloodIcon,
  },
];

const SideBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <Box
      sx={{
        height: "100vh",
      }}
    >
      <Box
        sx={{
          width: {
            lg: "186px",
            md: "170px",
            sm: "160px",
            xs: "150px",
          },
          cursor: 'pointer',
          mx: "11%",
          mt: "20px",
        }}
        onClick={() => navigate("/")}
      >
        <img src={BrandLogo} alt="Brand Logo" width="100%" />
      </Box>
      <Box mt="50px">
        <Box>
          <Box
            sx={{
              mt: "35px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              mx: "10%",
            }}
          >
            {NavItems.map((items) => {
              const isActive = currentPath === items.link;

              return (
                <Box
                  key={items.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    cursor: "pointer",
                    borderRadius: "5px",
                    padding: "8px",
                    "&:hover": {},
                    color: isActive ? "#F24769" : "black",
                  }}
                  onClick={() => navigate(items.link)}
                >
                  <Box sx={{width:"30px", display:"flex", justifyContent:"center"}}>
                    <img
                      src={isActive ? items.activeIcon : items.icon}
                      alt={items.label}
                    />
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: "500",
                      width: "100%",
                      color: isActive ? "#F24769" : "black",
                    }}
                  >
                    {items.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default SideBar;
