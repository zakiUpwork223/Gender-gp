import React, { ChangeEvent, useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import backArrow from "../../assets/svgs/back-arrow.svg";
import { Box, Container, InputAdornment, Typography } from "@mui/material";
import ProfileInfoCard from "../../components/Card/ ProfileInfoCard";
import PersonalInfoCard from "../../components/Card/PersonalInfoCard";

function ProfileSetting() {
  return (
    <Layout
      headerText={
        <Header
          headerImage={backArrow}
          headerText="Profile Setting"
          sx={{ fontSize: "16px", ml: "10px", cursor: "pointer" }}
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
          display: "flex",
          justifyContent: "space-around",
          margin: "10px auto 0 auto",
          gap: "15px",
          borderRadius: "5px",
        }}
      >
        <Container maxWidth="lg">
          <ProfileInfoCard />
          <PersonalInfoCard />
        </Container>
      </Box>
    </Layout>
  );
}

export default ProfileSetting;
