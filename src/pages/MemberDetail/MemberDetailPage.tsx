import React from "react";
import { Box, Grid } from "@mui/material";
import backArrow from "../../assets/svgs/back-arrow.svg";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import CustomCard from "../../components/Card/Card";
import MemberPrescription from "../../components/Card/MembersPrescription";

const MemberDetailPage: React.FC = () => {
  const cardData = [
    {
      title: "Medications",
      content: [
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
      ],
    },
    {
      title: "Raw Response",
      content: [
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
      ],
    },
    {
      title: "Blood Test",
      content: [
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
      ],
    },
    {
      title: "Medical History",
      content: [
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
      ],
    },
    {
      title: "Fees",
      content: [
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
      ],
    },
    {
      title: "Problems",
      content: [
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
        {
          label: "Metformin",
          value: "Take 2 tablets once daily after meal",
          date: "12/02/2024",
        },
      ],
    },
  ];

  return (
    <Layout
      headerText={
        <Header
          headerImage={backArrow}
          headerText="Member Detail Page"
          sx={{
            fontSize: "16px",
            ml: "10px",
            color: "#393939",
            cursor: "pointer",
          }}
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
      <Box sx={{ p: 3 }}>
        <MemberPrescription />

        <Grid container spacing={3}>
          {cardData.map((data, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <CustomCard title={data.title} content={data.content} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Layout>
  );
};

export default MemberDetailPage;
