import React, { useState, ChangeEvent } from "react";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import { Typography, Box, InputAdornment } from "@mui/material";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";
import { Search } from "@mui/icons-material";
import WelcomeImg from "../../assets/svgs/welcome-img.svg";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [textValue, setTextValue] = useState<string>("");
  const navigate = useNavigate();

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) =>
    setTextValue(e.target.value);

  const handleSearch = () => {
    console.log("Searching with:", {
      textValue,
    });
    navigate(`/member-detail/${textValue}`);
  };

  const handleKeyDown = (e: any) => {
    console.log("enter key")
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <Layout
      headerText={
        <Header
          headerText="Welcome to the HomePage"
          sx={{ fontSize: "20px", padding: "0px 15px" }}
        />
      }
    >
      <Box
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#D7D7D7",
        }}
      />
      <Box
        sx={{
          ml: { xl: 2, lg: 2, md: 2, sm: 1, xs: 0 },
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          margin: {
            xl: "20px 20px",
            lg: "35px 20px",
            md: "30px 20px",
            sm: "30px 15px",
            xs: "20px",
          },
        }}
      >
        <GenericInput
          label="Search Member by Email, Name or Date of Birth"
          labelSx={{ color: "#393939" }}
          type="text"
          placeholder="Search"
          value={textValue}
          onChangeInput={handleTextChange}
          startAdornment={
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          }
          sx={{
            height: "40px",
            mb: "20px",
            width: {
              xs: "95%",
              sm: "80%",
              md: "60%",
              lg: "50%",
              xl: "40%",
            },
            bgcolor: "white",
          }}
        />
        <GenericButton
          label="Search"
          disabled={textValue ? false : true}
          sx={{
            width: {
              xs: "95%",
              sm: "30%",
              md: "20%",
              lg: "13%",
              xl: "15%",
            },
            height: "40px",
            bgcolor: "#F24769",
            fontSize: "16px",
            textTransform: "capitalize",
            color: "white",
            borderRadius: "5px",
            "&:hover": {
              bgcolor: "#F24769",
            },
          }}
          onClick={handleSearch}
        />
        <Typography>Member not found!</Typography>
      </Box>

      <Box
        sx={{
          position: "fixed",
          bottom: "20px",
          right: "30px",
          zIndex: "1",
          width: {
            lg: "462.89px",
            md: "420px",
            sm: "390px",
            xs: "80%",
          },
        }}
      >
        <img src={WelcomeImg} alt="WelcomeImg" width="100%" />
      </Box>
    </Layout>
  );
}

export default HomePage;
