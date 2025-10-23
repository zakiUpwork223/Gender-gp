import React, { useState, ChangeEvent, ReactNode } from "react";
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

interface InputFieldProps {
    label: string;
    key: string;
    type: "number" | "select" | "text" | "email" | "password" | "date";
    value: any;
    onChange: (event: ChangeEvent<HTMLInputElement> | SelectChangeEvent<string>) => void;
    options?: Array<{ value: string; label: string }>;
  }
interface EditModalProps {
    open: boolean;
    handleClose: () => void;
    title?: string;
    inputFields: any;
    onSubmit: () => void;
    onCancel?: () => void;
    submitLabel?: string;
    cancelLabel?: string;
    footerContent?: ReactNode;
  }

const GenericModal: React.FC<EditModalProps> = ({
  open,
  handleClose,
  title = "Edit Information",
  inputFields,
  onSubmit,
  onCancel,
  submitLabel = "Update",
  cancelLabel = "Cancel",
  footerContent,
}) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={modalStyles}>
        <Box
          onClick={handleClose}
          sx={{ display: "flex", justifyContent: "space-between", mb: 2, cursor: "pointer" }}
        >
          <Typography>{title}</Typography>
          <img src={CloseIcon} alt="close-icon" />
        </Box>
        <Divider sx={{ width: "100%", margin: "auto", mb: 2 }} />
        <Box sx={{ overflow: "scroll", height: "370px" }}>
          {inputFields.map((field: any, index: number) => (
            <FormControl fullWidth sx={{ mb: 2 }} key={index}>
              <GenericInput
                type={field.type}
                placeholder={field.label}
                label={field.label}
                value={field.value}
                onChangeInput={field.type === "select" ? undefined : field.onChange}
                onChangeSelect={field.type === "select" ? field.onChange : undefined}
                options={field.options}
                sx={{ height: "40px", width: "100%" }}
              />
            </FormControl>
          ))}
        </Box>
        <Box sx={{ display: "flex", gap: 2 }}>
          <GenericButton
            label={cancelLabel}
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
            onClick={onCancel}
          />

          <GenericButton
            label={submitLabel}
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
            onClick={onSubmit}
          />
        </Box>
        {footerContent && <Box sx={{ mt: 2 }}>{footerContent}</Box>}
      </Box>
    </Modal>
  );
};

export default GenericModal;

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
