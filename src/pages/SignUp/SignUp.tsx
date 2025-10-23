import { Box, Checkbox, Typography, IconButton } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignUpImg from "../../assets/svgs/sign-up-img.svg";
import BrandLogo from "../../assets/svgs/brand-logo-black.svg";
import MicrosoftIcon from "../../assets/svgs/logos_microsoft-icon.svg";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const SignUp = () => {
  const [checked, setChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handlePasswordVisibilityToggle = () => {
    setShowPassword(!showPassword);
  };

  const handleConfirmPasswordVisibilityToggle = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
      }}
    >
      <Box
        flex={1}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Box>
          <Box
            sx={{
              width: {xl : "50%", lg : "50%", md : "50%", sm : "70%", xs : "60%"},
              m: "auto",
            }}
          >
            <img src={BrandLogo} alt="Brand Logo" width="100%" />
          </Box>

          <Box
            sx={{
              width: { lg: "550px", md: "400px", sm: "90%", xs: "100%" },
              m: "auto",
            }}
          >
            <Typography
              sx={{
                 width: {
                  xl: "70%",
                  lg: "70%",
                  md: "70%",
                  sm: "90%",
                  xs: "80%",
                },
                fontSize: {
                  xl: "16px",
                  lg: "16px",
                  md: "14px",
                  sm: "12px",
                  xs: "12px",
                },
                textAlign: "center",
                margin: "30px auto 0 auto",
              }}
            >
              You have accepted an invitation via email, create a password to
              continue.
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                color: "black",
                fontSize: { lg: "18px", md: "16px", xs: "14px" },
                 width: {
                  xl: "70%",
                  lg: "70%",
                  md: "70%",
                  sm: "90%",
                  xs: "80%",
                },
                margin: "30px auto 0 auto",
              }}
            >
              <Box sx={{ position: "relative" }}>
                <GenericInput
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter a Password"
                  sx={{
                    bgcolor: "white",
                    height: { lg: "55px", md: "50px", sm: "45px", xs: "40px" },
                    borderRadius: "8px",
                  }}
                  label="Create Password"
                />
                <IconButton
                  onClick={handlePasswordVisibilityToggle}
                  sx={{
                    position: "absolute",
                    right: "10px",
                    top: "43%",
                    transform: "translateY(-50%)",
                    padding: "0px",
                    height: "24px",
                  }}
                >
                  {showPassword ? (
                    <VisibilityOffIcon
                      sx={{ fontSize: "20px", color: "#D9D9D9" }}
                    />
                  ) : (
                    <VisibilityIcon
                      sx={{ fontSize: "20px", color: "#D9D9D9" }}
                    />
                  )}
                </IconButton>
                <Typography sx={{ fontSize: "10px", padding: 0 }}>
                  Password must include a minimum of 8 characters, an uppercase
                  letter, a lowercase letter, and a special character.
                </Typography>
              </Box>

              <Box sx={{ position: "relative", mt: "20px" }}>
                <GenericInput
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your new Password"
                  sx={{
                    bgcolor: "white",
                    height: { lg: "55px", md: "50px", sm: "45px", xs: "40px" },
                    borderRadius: "8px",
                  }}
                  label="Confirm Password"
                />
                <IconButton
                  onClick={handleConfirmPasswordVisibilityToggle}
                  sx={{
                    position: "absolute",
                    right: "10px",
                    top: "35%",
                    transform: "translateY(50%)",
                    padding: "0",
                  }}
                >
                  {showConfirmPassword ? (
                    <VisibilityOffIcon
                      sx={{ fontSize: "20px", color: "#D9D9D9" }}
                    />
                  ) : (
                    <VisibilityIcon
                      sx={{ fontSize: "20px", color: "#D9D9D9" }}
                    />
                  )}
                </IconButton>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Checkbox
                  checked={checked}
                  onChange={handleChange}
                  inputProps={{ "aria-label": "controlled" }}
                  sx={{ color: "black" }}
                />
                <Typography sx={{ fontSize: "14px" }}>
                  I agree to the terms & policy.
                </Typography>
              </Box>
            </Box>

            <Box display="flex" justifyContent="center" mt="20px">
              <GenericButton
                sx={{
                  bgcolor: "#F24769",
                  fontSize: { lg: "18px", md: "16px", xs: "14px" },
                  textTransform: "capitalize",
                  color: "white",
                  height: "43px",
                  width: { lg: "205px", md: "180px", xs: "180px" },
                  borderRadius: "10px",
                  "&:hover": {
                    bgcolor: "#F24769",
                    color: "white",
                    border: "1px solid #F24769",
                  },
                }}
                label="Continue"
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                 width: {
                  xl: "70%",
                  lg: "70%",
                  md: "70%",
                  sm: "90%",
                  xs: "80%",
                },
                margin: "20px auto 0 auto",
              }}
            >
              <Box width="100%" height="1px" bgcolor="black" />
              <Typography
                sx={{
                  fontSize: { lg: "16px", md: "14px", xs: "12px" },
                  fontWeight: "500",
                  color: "black",
                }}
              >
                Or
              </Typography>
              <Box width="100%" height="1px" bgcolor="black" />
            </Box>

            <Box
              sx={{
                display: "flex",
                gap: "20px",
                mt: "20px",
                justifyContent: "center",
              }}
            >
              <GenericButton
                icon={MicrosoftIcon}
                iconPosition="before"
                iconHeight="15px"
                iconWidth="15px"
                sx={{
                  bgcolor: "transparent",
                  fontSize: { lg: "14px", md: "12px", xs: "10px" },
                  width: { lg: "205px", md: "180px", xs: "180px" },
                  justifyContent: "center",
                  textAlign: "center",
                  textTransform: "capitalize",
                  color: "black",
                  height: "45px",
                  borderRadius: "10px",
                  "&:hover": {
                    bgcolor: "transparent",
                  },
                  border: "1px solid black",
                }}
                label="Sign in with Microsoft"
              />
            </Box>

            <Box mt="20px" display="flex" justifyContent="center">
              <Typography sx={{ color: "black",    fontSize: {
                  xl: "14px",
                  lg: "14px",
                  md: "12px",
                  sm: "12px",
                  xs: "10px",
                }, }}>
                Already have an account?{" "}
                <Typography
                  component="a"
                  sx={{
                    fontSize: {
                      xl: "14px",
                      lg: "14px",
                      md: "12px",
                      sm: "12px",
                      xs: "12px",
                    },
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                  onClick={() => navigate("/sign-in")}
                >
                  Sign In here
                </Typography>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        flex={1}
        sx={{
          display: { sm: "block", xs: "none" },
          backgroundImage: `url(${SignUpImg})`,
          backgroundSize: "cover",
        }}
      />
    </Box>
  );
};

export default SignUp;
