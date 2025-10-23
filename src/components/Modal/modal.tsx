import React, { useState, ChangeEvent } from "react";
import {
  Modal,
  Box,
  FormControl,
  Typography,
  Divider,
  SelectChangeEvent,
} from "@mui/material";
import CloseIcon from "../../assets/svgs/close-icon.svg";
import GenericInput from "../../components/GenericInput/GenericInput";
import GenericButton from "../../components/GenericBtn/GlobalBtn";

interface EditModalProps {
  open: boolean;
  handleClose: () => void;
}

const EditModal: React.FC<EditModalProps> = ({ open, handleClose }) => {
  const [dateValue1, setDateValue1] = useState<string>("");
  const [dropdownValue, setDropdownValue] = useState<string>("");

  const handleDateChange1 = (e: ChangeEvent<HTMLInputElement>) =>
    setDateValue1(e.target.value);
  const handleDropdownChange = (event: SelectChangeEvent<string>) =>
    setDropdownValue(event.target.value as string);

  const handleUpdate = () => {
    console.log("Searching with:", {
      dateValue1,
      dropdownValue,
    });
  };

  const handleCancel = () => {
    setDropdownValue("");
  };
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={modalStyles}>
        <Box onClick={handleClose} sx={{ display: "flex", justifyContent: "space-between", mb: 2, cursor: 'pointer' }}>
          <Typography>Edit Information</Typography>
          <img src={CloseIcon} alt="close-icon" />
        </Box>
        <Divider sx={{ width: "100%", margin: "auto", mb: 2 }} />
        <Box sx = {{overflow : "scroll", height : "370px"}}>
          <Box sx={{ display: "flex", mb: 1 }}>
            <Typography>TR ID:</Typography>
            <Typography>1234567890</Typography>
          </Box>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <GenericInput
              type="date"
              placeholder="DD|MM|YYYY"
              label="Date Recieved"
              value={dateValue1}
              onChangeInput={handleDateChange1}
              sx={{ height: "40px", width: "100%" }}
            />
          </FormControl>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <GenericInput
              type="select"
              label="Okay to Issue"
              value={dropdownValue}
              onChangeSelect={handleDropdownChange}
              placeholder="Select"
              placeholderSx={{ color: "#B9B9B9" }}
              options={[
                { value: "yess", label: "Yess" },
                { value: "no", label: "No" },
              ]}
              sx={{
                height: "40px",
                width: "100%",
                mb: "20px",
                bgcolor: "white",
              }}
            />
            <GenericInput
              type="select"
              label="Payments Done"
              value={dropdownValue}
              onChangeSelect={handleDropdownChange}
              placeholder="Select"
              placeholderSx={{ color: "#B9B9B9" }}
              options={[
                { value: "yess", label: "Yess" },
                { value: "no", label: "No" },
              ]}
              sx={{
                height: "40px",
                width: "100%",
                mb: "20px",
                bgcolor: "white",
              }}
            />
            <GenericInput
              type="select"
              label="Pharmacy"
              value={dropdownValue}
              onChangeSelect={handleDropdownChange}
              placeholder="Select"
              placeholderSx={{ color: "#B9B9B9" }}
              options={[
                { value: "clynxx", label: "Clynxx" },
                { value: "smartway", label: "Smartway" },
                { value: "paper", label: "Paper" },
              ]}
              sx={{
                height: "40px",
                width: "100%",
                mb: "20px",
                bgcolor: "white",
              }}
            />
            <GenericInput
              type="select"
              label="Status"
              value={dropdownValue}
              onChangeSelect={handleDropdownChange}
              placeholder="Select"
              placeholderSx={{ color: "#B9B9B9" }}
              options={[
                { value: "", label: "Clynxx" },
                { value: "smartway", label: "Smartway" },
                { value: "paper", label: "Paper" },
              ]}
              sx={{
                height: "40px",
                width: "100%",
                mb: "20px",
                bgcolor: "white",
              }}
            />
          </FormControl>
        </Box>
        <Box sx={{ display: "flex", gap: 2 }}>
          <GenericButton
            label="Cancel"
            sx={{
              width: "100%",
              height: "40px",
              fontSize: "16px",
              textTransform: "capitalize",
              color: "#B9B9B9",
              borderRadius: "5px",
              border: "1px solid #B9B9B9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              "&:hover": {
                color: "#B9B9B9",
                borderColor: "#B9B9B9",
              },
            }}
            onClick={handleCancel}
          />

          <GenericButton
            label="Update"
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
            onClick={handleUpdate}
          />
        </Box>
      </Box>
    </Modal>
  );
};

export default EditModal;

const modalStyles = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  height: 487,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "8px",
  p: 3,
};