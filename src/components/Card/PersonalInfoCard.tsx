import React from "react";
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Grid,
  Box,
} from "@mui/material";
import GenericInput from "../GenericInput/GenericInput";
import GenericButton from "../GenericBtn/GlobalBtn";
import EditIcon from "../../assets/svgs/eidt-icon.svg";

const PersonalInfoCard: React.FC = () => {
  const handleEditClick = (fieldName: string) => {
    console.log(`Edit clicked for ${fieldName}`);
  };

  const inputFields = [
    { label: "Designation", value: "Dr" },
    { label: "Experience", value: "10 years" },
    { label: "Email", value: "johndoe@gmail.com" },
    { label: "Address", value: "5 ashenhurst road, UK" },
    { label: "Phone", value: "+92 308478689824543" },
  ];

  return (
    <Card sx={{ padding: 1, marginTop: 2 }}>
      <CardContent>
        <Typography variant="h6">Personal Information</Typography>
        <Grid container spacing={2} sx={{ marginTop: 2 }}>
          {inputFields.map((field, index) => (
            <Grid
              item
              xs={12}
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <Box
                sx={{
                  width: { xs: "100%", sm: "70%", md: "50%", lg: "50%" },
                  marginRight: 2,
                }}
              >
                <GenericInput
                  type="text"
                  label={field.label}
                  value={field.value}
                  name={field.label.toLowerCase()}
                  placeholder={field.label}
                  disabled={true}
                  sx={{ marginBottom: { xs: 1, sm: 0 } }}
                />
              </Box>
              <IconButton
                sx={{ alignSelf: { xs: "flex-end", sm: "center" } }}
                onClick={() => handleEditClick(field.label)}
              >
                <img src={EditIcon} alt="edit-icon" />
              </IconButton>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            marginTop: 3,
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            <GenericButton
              label="Delete my account"
              sx={{
                width: { lg: "165px", xs: "100%" },
                height: "37px",
                fontSize: "14px",
                textTransform: "capitalize",
                color: "#F24769",
                borderRadius: "5px",
                border: "1px solid #F24769",
                "&:hover": {
                  color: "#F24769",
                  borderColor: "#F24769",
                },
              }}
            />
            <GenericButton
              label="Reset Password"
              sx={{
                width: { lg: "165px", xs: "100%" },
                height: "37px",
                fontSize: "14px",
                textTransform: "capitalize",
                color: "#F24769",
                borderRadius: "5px",
                border: "1px solid #F24769",
                "&:hover": {
                  color: "#F24769",
                  borderColor: "#F24769",
                },
              }}
            />
          </Box>
          <GenericButton
            label="Update"
            sx={{
              width: { lg: "120px" },
              height: "37px",
              fontSize: "14px",
              textTransform: "capitalize",
              color: "#FFFFFF",
              bgcolor: "#F24769",
              borderRadius: "5px",
              border: "1px solid #F24769",
              "&:hover": {
                color: "#FFFFFF",
                bgcolor: "#F24769",
              },
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default PersonalInfoCard;
