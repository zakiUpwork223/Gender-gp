import React, { ChangeEvent, useState } from "react";
import { Box, Grid, SelectChangeEvent } from "@mui/material";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";
import CloseIcon from "../../assets/svgs/close-icon.svg";

interface FormFieldsInterface {
  search: string,
  setSearch: (value: string) => void
  handleApiCall: (email: string) => void
}

const FormFields = ({ search, setSearch, handleApiCall }: FormFieldsInterface) => {
  const [textValue, setTextValue] = useState<string>("");
  const [dateValue1, setDateValue1] = useState<string>("");
  const [dateValue2, setDateValue2] = useState<string>("");
  const [dropdownValue, setDropdownValue] = useState<string>("");

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) =>
    setTextValue(e.target.value);

  const handleDateChange1 = (e: ChangeEvent<HTMLInputElement>) =>
    setDateValue1(e.target.value);

  const handleDateChange2 = (e: ChangeEvent<HTMLInputElement>) =>
    setDateValue2(e.target.value);

  const handleDropdownChange = (event: SelectChangeEvent<string>) =>
    setDropdownValue(event.target.value as string);

  const handleSearch = () => {
    console.log("Searching with:", {
      textValue,
      dateValue1,
      dateValue2,
      dropdownValue,
    });
    setSearch(textValue)
    handleApiCall(textValue)
  };

  const handleClear = () => {
    setTextValue("");
    setDateValue1("");
    setDateValue2("");
    setDropdownValue("");
    setSearch("")
  };

  return (
    <Box
      sx={{
        margin: "auto",
        width: { xl: "97%", lg: "97%", md: "95%", sm: "95%", xs: "90%" },
        mt: 3,
      }}
    >
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={6} md={2} lg={2}  fontSize="12px">
          <GenericInput
            type="text"
            label="Search here"
            labelSx={{ color: "#393939" }}
            placeholder="Search"
            value={textValue}
            onChangeInput={handleTextChange}
            sx={{ height: "40px", width: "100%", mb: "20px", bgcolor:"white" }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2} lg={2}  fontSize="12px">
          <GenericInput
            type="date"
            placeholder="DD|MM|YYYY"
            label="From Date"
            labelSx={{ color: "#393939" }}
            value={dateValue1}
            onChangeInput={handleDateChange1}
            sx={{ height: "40px", width: "100%", mb: "20px", bgcolor:"white" }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2} lg={2}  fontSize="12px">
          <GenericInput
            type="date"
            label="To Date"
            labelSx={{ color: "#393939" }}
            placeholder="DD|MM|YYYY"
            value={dateValue2}
            onChangeInput={handleDateChange2}
            sx={{ height: "40px", width: "100%", mb: "20px", bgcolor:"white" }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2} lg={2}  fontSize="12px">
          <GenericInput
            type="select"
            label="Status"
            labelSx={{ color: "#393939" }}
            value={dropdownValue}
            onChangeSelect={handleDropdownChange}
            placeholder="Select Status"
            options={[
              { value: "requested", label: "Requested" },
              { value: "sent", label: "Sent" },
              { value: "recieved", label: "Recieved" },
              { value: "dispensed", label: "Dispensed" },
            ]}
            sx={{ height: "40px", width: "100%", mb: "20px",  bgcolor:"white" }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2} lg={2}  fontSize="12px">
          <GenericButton
            label="Clear"
            icon={CloseIcon}
            iconPosition="after"
            iconHeight="10px"
            iconWidth="10px"
            sx={{
              width: "100%",
              height: "40px",
              fontSize: "14px",
              textTransform: "capitalize",
              color: "#F24769",
              borderRadius: "5px",
              border: "1px solid #F24769",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              "&:hover": {
                color: "#F24769",
                borderColor: "#F24769",
              },
            }}
            onClick={handleClear}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2} lg={2}  fontSize="12px">
          <GenericButton
            label="Search"
            sx={{
              width: "100%",
              height: "40px",
              bgcolor: "#F24769",
              fontSize: "14px",
              textTransform: "capitalize",
              color: "white",
              borderRadius: "5px",
              "&:hover": {
                bgcolor: "#F24769",
              },
            }}
            onClick={handleSearch}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default FormFields;
