import React, { ChangeEvent, useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import Header from "../../components/Header/Header";
import backArrow from "../../assets/svgs/back-arrow.svg";
import { Box, Checkbox, CircularProgress, InputAdornment, Typography } from "@mui/material";
import GenericTable from "../../components/GenericTable/GenericTable";
import { BloodTestData, BloodTestHeaders, BloodTestModalLabels, tableData } from "../Treatment/mockData";
import CheckedIcon from "../../assets/svgs/checked-icon.svg";
import UncheckedIcon from "../../assets/svgs/unchecked-icon.svg";
import CustomSwitch from "../../components/CustomSwitch/CustomSwitch";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch } from "../../redux/store";
import { response } from "../../redux/slices/slice";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";
import { Search } from "@mui/icons-material";
import GenericPagination from "../../components/GenericPagination/GenericPagination";
import EditIcon from '@mui/icons-material/Edit';
import EditModal from "../../components/Modal/modal";
import GenericModal from "../../components/Modal/generic-modal";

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

function BloodTest() {
  const [textValue, setTextValue] = useState<string>("");
  const [checkboxStates, setCheckboxStates] = useState<boolean[]>(
    tableData.map((row: TableRow) => row.paymentsDone || false)
  );
  const [recommendations, setRecommendations] = useState<any>([])
  const [open,setOpen] = useState(false)

  const data = useSelector((state: any) => state.response.data)
  const loading = useSelector((state: any) => state.response.isLoading)
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const dispatch = useDispatch<AppDispatch>();

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) =>
  setTextValue(e.target.value);

  const handleSearch = () => {
    console.log("Searching with:", {
      textValue,
    });
    if(textValue) {
      dispatch(response({ email: textValue }))
    }
  };

  const handleModal = () => {
    setOpen(!open)
  }

  useEffect(() => {
    if (loading == false) {
      if (data.output) {
        if (data.output.blood_tests && data.output.blood_tests.length > 0) {
          setRecommendations(data.output.blood_tests)
        } else {
          setRecommendations(BloodTestData)
        }
      } else {
        setRecommendations(BloodTestData)
      }
    }

    return () => {
      setRecommendations([])
    }
  }, [data, loading])

  const handleCheckboxChange =
    (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setCheckboxStates((prevStates) => {
        const updatedStates = [...prevStates];
        updatedStates[index] = event.target.checked;
        return updatedStates;
      });
    };

  const labels = [...BloodTestModalLabels]

  const updatedLabels = BloodTestModalLabels.map((label) => ({
    ...label,
    value: selectedItem ? selectedItem[label.key] : 0, // Set the value based on the key
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setSelectedItem((prev: any) => ({
        ...prev,
        [label.key]: value,
      }));
    },
  }));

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


  const totalItems = tableData.length;
  const currentItems = tableData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const isSmallScreen = window.innerWidth < 600;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleKeyDown = (e: any) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleItem = (item: any) => {
    if(open) {
      setSelectedItem(null);
    } else {
      setSelectedItem(item);
    }
  }

  const TableColumn = [
    "id",
    "alananine_transferase_alt_sgpt_alat",
    "alananine_transferase_units",
    "aspartate_aminotransferase_ast_sgot_asat",
    "aspartate_aminotransferase_units",
    "blood_results_readable",
    "blood_test_status",
    "estrogen_units",
    "haematocrit_hct",
    "haematocrit_units",
    "is_verified",
    "oestradiol_estradiol_estrogen_level",
    "patient_id",
    "potassium_kalium",
    "potassium_units",
    "response_id",
    "testosterone_level",
    "testosterone_units",
    "upload_date",
    () => <Box onClick={handleModal}><EditIcon sx={{ fontSize: '20px', color: '#F24769', cursor: 'pointer' }}/></Box>
  ];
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
            onKeyPress={handleKeyDown}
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
            height: "calc(100vh - 350px)"
          }}
        >
          <GenericTable
            loading={loading}
            headings={BloodTestHeaders}
            data={recommendations}
            column={TableColumn}
            handleItem={handleItem}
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
      {/* <EditModal open={open} handleClose={handleModal}/> */}
      <GenericModal open={open} handleClose={handleModal} title='Edit Blood Test' onSubmit={handleModal} onCancel={handleModal} inputFields={updatedLabels}
      />
    </Layout>
  );
}

export default BloodTest;

const checkboxStyles = {
  color: "#2A801C",
  "& .css-i4bv87-MuiSvgIcon-root": { fontSize: "16px" },
};
