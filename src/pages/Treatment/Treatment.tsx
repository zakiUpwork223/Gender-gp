import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import backArrow from "../../assets/svgs/back-arrow.svg";
import FormFields from "../Home/FormFields";
import { Box, Checkbox, CircularProgress, Typography ,  useMediaQuery, useTheme} from "@mui/material";
import GenericTable from "../../components/GenericTable/GenericTable";
import { TreatmentRecommendationHeaders,  tableData } from "../Treatment/mockData";
import CheckedIcon from "../../assets/svgs/checked-icon.svg";
import UncheckedIcon from "../../assets/svgs/unchecked-icon.svg";
import CustomSwitch from "../../components/CustomSwitch/CustomSwitch";
import GenericPagination from "../../components/GenericPagination/GenericPagination";
import { useDispatch, useSelector } from "react-redux";
import { response } from "../../redux/slices/slice";
import { AppDispatch } from "../../redux/store";
import EditIcon from '@mui/icons-material/Edit';
import EditModal from "../../components/Modal/modal";


interface TableRow {
  srNr: string;
  trId: string;
  email: string;
  lNameDOB: string;
  dateReceived: string;
  okayToIssue: string;
  prescriptioNs: string;
  paymentsDone: boolean;
  pharmacy: string;
  status: string;
}

function Treatment() {
  const [checkboxStates, setCheckboxStates] = useState<boolean[]>(
    tableData.map((row: TableRow) => row.paymentsDone || false)
  );
  const [recommendations,setRecommendations] = useState([])
  const [search,setSearch] = useState('')
  const [open,setOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const data = useSelector((state: any) => state.response.data)
  const loading = useSelector((state: any) => state.response.isLoading)

  const dispatch = useDispatch<AppDispatch>();

  const handleApiCall = (email: string) => {
    dispatch(response({email}))
  }

  useEffect(() => {
    if (loading == false) {
      if (data.output) {
        if (data.output.treatment_recommmendation && data.output.treatment_recommmendation.length > 0) {
          setRecommendations(data.output.treatment_recommmendation)
        }
      }
    }

    return () => {
      setRecommendations([])
    }
  }, [data, loading])

  const handleModal = () => {
    setOpen(!open)
  }

  const handleCheckboxChange =
    (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setCheckboxStates((prevStates) => {
        const updatedStates = [...prevStates];
        updatedStates[index] = event.target.checked;
        return updatedStates;
      });
    };
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const paymentsDoneCol = (ele: TableRow, index: number) => (
    <Box key={index}>
      <Checkbox
        checked={checkboxStates[index] || false}
        onChange={handleCheckboxChange(index)}
        inputProps={{ "aria-label": "controlled" }}
        checkedIcon={<img src={CheckedIcon} alt="Checked" />}
        icon={<img src={UncheckedIcon} alt="Unchecked" />}
        sx={checkboxStyles}
      />
    </Box>
  );

  const okayToIssue = () => {
    return <CustomSwitch />;
  };

  const TableColumn = [
    "id",
    "notes",
    "patient_id",
    "treatment_recommendation",
    "generation_date",
    () => <Box onClick={handleModal}> <EditIcon sx={{ fontSize: '20px', color: '#F24769', cursor: 'pointer' }}/></Box>
  ];

  const totalItems = tableData.length;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const currentItems = tableData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <Layout
      headerText={
        <Header
          headerImage={backArrow}
          headerText="Back"
          sx={{ fontSize: "16px", ml: "10px" }}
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
      <FormFields search={search} setSearch={setSearch} handleApiCall={handleApiCall}/>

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
            loading={loading}
            headings={TreatmentRecommendationHeaders}
            data={recommendations}
            column={TableColumn}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: isSmallScreen ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isSmallScreen ? "flex-start" : "center",
            mt: {xl : 2, lg : 2, md : 2, sm : 1, xs : 1},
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
      <EditModal open={open} handleClose={handleModal}/>
    </Layout>
  );
}

export default Treatment;

const checkboxStyles = {
  color: "#2A801C",
  "& .css-i4bv87-MuiSvgIcon-root": { fontSize: "16px" },
};
