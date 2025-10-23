import {
  Box,
  Typography,
  MenuItem,
  IconButton,
  Paper,
  ClickAwayListener,
  Divider,
} from "@mui/material";
import React, { useState } from "react";
import Profileimg from "../../assets/svgs/profile-img.svg";
import ArrowDown from "../../assets/svgs/down-arrow.svg";
import ProfileIcon from "../../assets/svgs/member.svg";
import LogoutIcon from "../../assets/svgs/logout-icon.png";
import cIcon from "../../assets/svgs/c-icon.svg";
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  headerText: string;
  headerImage?: string;
  sx?: Object;
  onClick?: () => void;
}

const Header = ({ headerText, headerImage, sx, onClick }: HeaderProps) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);
  const handleDropdownToggle = () => {
    setOpen(!open);
  };

  const handleSelectOption = (option: string) => {
    console.log(option);
    setOpen(false);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        m: "auto",
        position: "relative",
        bgcolor: "#F9F9F9",
      }}
    >
      <Box display="flex" alignItems="center" onClick={onClick}>
        {headerImage && (
          <Box
            component="img"
            src={headerImage}
            alt="Header Image"
            sx={{
              width: "12px",
              height: "12px",
              cursor: "pointer",
              color : "#252525",
              ...sx,
            }}
          />
        )}
        <Typography
          sx={{
            fontWeight: "500",
            color: "#393939",
            ...sx,
          }}
        >
          {headerText}
        </Typography>
      </Box>
      <Box display="flex" alignItems="center" gap="15px">
        <Typography variant="body2" color="black">
          John Doe
        </Typography>
        <Box
          sx={{
            borderRadius: "50%",
            overflow: "hidden",
            width: "40px",
            height: "40px",
          }}
        >
          <img src={Profileimg} alt="Profile Icon" width="100%" />
        </Box>
        <ClickAwayListener onClickAway={() => setOpen(false)}>
          <Box>
            <IconButton
              onClick={handleDropdownToggle}
              sx={{ padding: 0 }}
              aria-label="Toggle Dropdown"
            >
              <img src={ArrowDown} alt="Arrow Down" />
            </IconButton>
            {open && (
              <Paper
                sx={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  mt: 1,
                  zIndex: 1,
                  bgcolor: "white",
                  borderRadius: "4px",
                  boxShadow: 3,
                }}
              >
                <Box
                  display="flex"
                  justifyContent="flex-end"
                  alignItems="center"
                  width="200px"
                  padding="10px"
                ></Box>
                <MenuItem
                  onClick={() => navigate('/profile-setting')}
                  sx={{
                    fontSize: "12px",
                    "&:hover": {
                      color: "#F24769",
                      bgcolor: "white",
                    },
                  }}
                >
                  <img
                    src={ProfileIcon}
                    alt="Profile"
                    style={{
                      width: "15px",
                      height: "15px",
                      marginRight: "10px",
                    }}
                  />
                  Edit Profile Settings
                </MenuItem>
                <Divider sx={{ width: "85%", margin: "auto" }} />
                <MenuItem
                  onClick={() => handleSelectOption("logout")}
                  sx={{
                    fontSize: "12px",
                    "&:hover": {
                      color: "#F24769",
                      bgcolor: "white",
                    },
                  }}
                >
                  <img
                    src={LogoutIcon}
                    alt="Logout"
                    style={{
                      width: "15px",
                      height: "15px",
                      marginRight: "10px",
                    }}
                  />
                  Logout
                </MenuItem>
                <Divider sx={{ width: "85%", margin: "auto" }} />
                <Box
                  sx={{
                    display: "flex",
                    width: "85%",
                    margin: "auto",
                    gap: "5px",
                    alignItems: "center",
                    mt: 2,
                    mb: 2,
                  }}
                >
                  <img
                    src={cIcon}
                    alt="icon"
                    style={{ width: "10px", height: "10px", color: "#B7B7B7" }}
                  />
                  <Typography
                    sx={{
                      fontSize: "10px",
                      textAlign: "center",
                      color: "#B7B7B7",
                    }}
                  >
                    Gender GP. All rights reserved 2024
                  </Typography>
                </Box>
              </Paper>
            )}
          </Box>
        </ClickAwayListener>
      </Box>
    </Box>
  );
};

export default Header;
