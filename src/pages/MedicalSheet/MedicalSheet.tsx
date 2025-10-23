import React, { ChangeEvent, useState } from "react";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import backArrow from "../../assets/svgs/back-arrow.svg";
import { Box, InputAdornment, Typography } from "@mui/material";
import GenericTable from "../../components/GenericTable/GenericTable";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";
import { Search } from "@mui/icons-material";
import GenericPagination from "../../components/GenericPagination/GenericPagination";
import { headersWithIcons, tableData } from "../MedicalSheet/mockData";
import { useNavigate } from "react-router-dom";

interface TableRow {
  srNr: string;
  date: string;
  id: string;
  uploadDate: string;
  patientId: string;
  bloodTestId: string;
  responseID: string;
  describesyouBest: string;
  medicalconditions: string;
  systolicBloodPressureReading: string;
  diastolicBloodPressureReading: string;
  HormoneDose: string;
  ANTIANDROGEN: string;
  TransitionSpeed: string;
  EstrogenConsent: string;
  ProgesteroneConsent: string;
  TestosteroneConsent: string;
  GnRHaConsent: string;
  AntiandrogenConsent: string;
  FinasterideConsent: string;
  EstrogenformulationWanted: string;
  ProgesteroneFormulation: string;
  TestosteroneFormulation: string;
  GnRHaformulationWanted: string;
  AntiandrogenWanted: string;
  BicalutamideWanted: string;
  FinasterideWanted: string;
  NoMedicationChosen: string;
  UnableEstrogen: string;
  UnableTestosterone: string;
  UnableSustanon: string;
  UnableProgesterone: string;
}

function MedicalSheet() {
  const navigate = useNavigate();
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
    "date",
    "id",
    "uploadDate",
    "patientId",
    "bloodTestId",
    "responseID",
    "describesyouBest",
    "medicalconditions",
    "systolicBloodPressureReading",
    "diastolicBloodPressureReading",
    "HormoneDose",
    "ANTIANDROGEN",
    "TransitionSpeed",
    "EstrogenConsent",
    "ProgesteroneConsent",
    "TestosteroneConsent",
    "GnRHaConsent",
    "AntiandrogenConsent",
    "FinasterideConsent",
    "EstrogenformulationWanted",
    "ProgesteroneFormulation",
    "TestosteroneFormulation",
    "GnRHaformulationWanted",
    "AntiandrogenWanted",
    "BicalutamideWanted",
    "FinasterideWanted",
    "NoMedicationChosen",
    "UnableEstrogen",
    "UnableTestosterone",
    "UnableSustanon",
    "UnableProgesterone",
  ];

  return (
    <Layout
      headerText={
        <Header
          headerImage={backArrow}
          headerText="Recent Medical Sheet"
          sx={{ fontSize: "16px", ml: "10px", cursor: "pointer" }}
          onClick={() => {
            navigate("/");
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
            label="Search here"
            labelSx={{
              fontSize: "16px",
              color: "#393939",
              mb: "10px",
            }}
            placeholder="Enter anything to search"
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
            headings={headersWithIcons.map((header) => ({
              ...header,
              headingSx: {},
            }))}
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

export default MedicalSheet;