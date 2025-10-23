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
import { headersWithIcons, tableData } from "../RawResponse/mokeData";
import { useNavigate } from "react-router-dom";

interface TableRow {
  SrNo: string;
  date: string;
  SubmissionID: string;
  Fertility: string;
  Counselling: string;
  Puberty: string;
  SystolicBP: string;
  DiastolicBP: string;
  EstrogenPreference: string;
  ProgesteronePreference: string;
  GnRHaBlocker: string;
  TransitionSpeed: string;
  DateofBirth: string;
  PrescriptionDestination: string;
  MedicalConditions: string;
  BloodTestResult: string;
  CivilRegistration: string;
  EstrogenUnits: string;
  CapacitytoConsent: string;
  GenderHistory: string;
  SocialMedicaTransitionSteps: string;
  SupportNetwork: string;
  HopesWishes: string;
  Difficulties: string;
  UnderstandingTreatment: string;
  DescribesBest: string;
  HormoneDoseWishes: string;
  Antiandrogen: string;
  PhoneNumber: string;
  Bloodtests: string;
  Prescriber: string;
  EstrogenHormoneTherapy: string;
  TestosteroneHormoneTherapy: string;
  ProgesteroneHormoneTherapy: string;
  GnRHaPubertyBlockers: string;
  AntiandrogensCyproterone: string;
  FinasterideDutasteride: string;
  InjectionAdministration: string;
  InvoiceID: string;
  ConsentEstrogenHormone: string;
  ConsentProgesteroneHormone: string;
  ConsentTestosteroneHormone: string;
  ConsentGnRHaPubertyBlockers: string;
  ConsentFinasteride: string;
  AntiandrogenConsent: string;
  BicalutamideAntiandrogen: string;
  BicalutamideAntiandrogen2: string;
  Howlongmedication: string;
  TotalFees: string;
  SetUp: string;
  Prescriber1: string;
  Paper: string;
  FBC: string;
  Liver: string;
  Kidney: string;
  Gender: string;
  Travelling: string;
  Raloxifene: string;
  MinoxidilTablets: string;
  MinoxidilLotion: string;
  Injection: string;
  Sessions: string;
  TemplateLetters: string;
  Prescription: string;
  BloodTests: string;
  BespokeLetters: string;
  OtherServices: string;
  ConsultationDoctor: string;
  CounsellingSession: string;
  Whobooksession: string;
  SurgeryReferral: string;
  IGS: string;
  GatheringSessionDoctor: string;
  GatheringSessionPsychologist: string;
  GatheringSessionAdvisor: string;
  Whichstatements: string;
}

function RawResponse() {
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
    "SubmissionID",
    "Fertility",
    "Counselling",
    "Puberty",
    "SystolicBP",
    "DiastolicBP",
    "EstrogenPreference",
    "ProgesteronePreference",
    "GnRHaBlocker",
    "TransitionSpeed",
    "DateofBirth",
    "PrescriptionDestination",
    "MedicalConditions",
    "BloodTestResult",
    "CivilRegistration",
    "EstrogenUnits",
    "CapacitytoConsent",
    "GenderHistory",
    "SocialMedicaTransitionSteps",
    "SupportNetwork",
    "HopesWishes",
    "Difficulties",
    "UnderstandingTreatment",
    "DescribesBest",
    "HormoneDoseWishes",
    "Antiandrogen",
    "PhoneNumber",
    "Bloodtests",
    "Prescriber",
    "EstrogenHormoneTherapy",
    "TestosteroneHormoneTherapy",
    "ProgesteroneHormoneTherapy",
    "GnRHaPubertyBlockers",
    "AntiandrogensCyproterone",
    "FinasterideDutasteride",
    "InjectionAdministration",
    "InvoiceID",
    "ConsentEstrogenHormone",
    "ConsentProgesteroneHormone",
    "ConsentTestosteroneHormone",
    "ConsentGnRHaPubertyBlockers",
    "ConsentFinasteride",
    "AntiandrogenConsent",
    "BicalutamideAntiandrogen",
    "BicalutamideAntiandrogen2",
    "Howlongmedication",
    "TotalFees",
    "SetUp",
    "Prescriber1",
    "Paper",
    "FBC",
    "Liver",
    "Kidney",
    "Gender",
    "Travelling",
    "Raloxifene",
    "MinoxidilTablets",
    "MinoxidilLotion",
    "Injection",
    "Sessions",
    "TemplateLetters",
    "Prescription",
    "BloodTests",
    "BespokeLetters",
    "OtherServices",
    "ConsultationDoctor",
    "CounsellingSession",
    "Whobooksession",
    "SurgeryReferral",
    "IGS",
    "GatheringSessionDoctor",
    "GatheringSessionPsychologist",
    "GatheringSessionAdvisor",
    "Whichstatements",
  ];

  return (
    <Layout
      headerText={
        <Header
          headerImage={backArrow}
          headerText="Recent Raw Response"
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

export default RawResponse;
