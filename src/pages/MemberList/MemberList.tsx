import React, { ChangeEvent, useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import backArrow from "../../assets/svgs/back-arrow.svg";
import { Box, InputAdornment, Typography } from "@mui/material";
import GenericTable from "../../components/GenericTable/GenericTable";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";
import { Search } from "@mui/icons-material";
import GenericPagination from "../../components/GenericPagination/GenericPagination";
import { headersWithIcons, tableData } from "../MemberList/mockData";
import VisibleIcon from "../../assets/svgs/visible.svg";

interface TableRow {
  srNr: string;
  id: string;
  name: string;
  email: string;
  lNameDOB: string;
  phone: string;
  address: string;
  view: string;
}

function MemberList() {
  const [textValue, setTextValue] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) =>
    setTextValue(e.target.value);

  const handleSearch = () => {
    console.log("Searching with:", {
      textValue,
    });
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const visible = (element: Record<string, any>) => (
    <Box textAlign="center">
      <img
        src={VisibleIcon}
        alt="View"
        style={{ cursor: "pointer", width: "15px", height: "10px" }}
        onClick={() => console.log(`View ${element.id}`)}
      />
    </Box>
  );
  const totalItems = tableData.length;
  const currentItems = tableData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const isSmallScreen = window.innerWidth < 600;

  const TableColumn: Array<
  string | ((element: Record<string, any>, index: number) => React.ReactNode)
> = [
  (element: Record<string, any>) => (
    <Box textAlign="center">{element.srNr}</Box>
  ),
  'id',
  'name',
  'email',
  'lNameDOB',
  'phone',
  'address',
  visible, 
];

  return (
    <Layout
      headerText={
        <Header
          headerImage={backArrow}
          headerText="Member List"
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
          p: "20px",
          borderRadius: "5px",
        }}
      >
        <Box sx={{ width: "100%" }}>
          <GenericInput
            type="text"
            label="Search Member by Email, Name or DOB"
            labelSx={{
              fontSize: "16px",
              color: "#393939",
              mb: "10px",
            }}
            placeholder="Enter email of the patient"
            value={textValue}
            onChangeInput={handleTextChange}
            startAdornment={
              <InputAdornment position="start">
                <Search sx={{ color: "#B9B9B9" }} />
              </InputAdornment>
            }
            sx={{ height: "40px", width: "100%", bgcolor: "white" }}
          />
        </Box>
        <Box sx={{ width: "17%", mt: "34px" }}>
          <GenericButton
            label="Search"
            sx={{
              width: "100%",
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
        </Box>
      </Box>

      <Box sx={{ px: "22px" }}>
        <Box
          sx={{
            p: "20px",
            border: "1.5px solid #EEEEEE",
            borderRadius: "5px",
            bgcolor: "white",
            height: "calc(100vh - 350px)",
          }}
        >
          <GenericTable
            headings={headersWithIcons}
            data={currentItems}
            column={TableColumn}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: isSmallScreen ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isSmallScreen ? "flex-start" : "center",
            mt: { xl: 2, lg: 2, md: 2, sm: 1, xs: 1 },
          }}
        >
          <Box>
            <Typography sx={{ fontSize: "12px", mb: isSmallScreen ? 1 : 0 }}>
              Showing {(currentPage - 1) * itemsPerPage + 1} -{" "}
              {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}{" "}
              entries
            </Typography>
          </Box>
          <Box>
            <GenericPagination
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </Box>
        </Box>
      </Box>
    </Layout>
  );
}

export default MemberList;

const checkboxStyles = {
  color: "#2A801C",
  "& .css-i4bv87-MuiSvgIcon-root": { fontSize: "16px" },
};
