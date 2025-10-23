import React, { useState } from "react";
import { ChangeEvent } from "react";
import GenericModal from "../../components/Modal/generic-modal";

const EditInfoModal: React.FC<{ open: boolean; handleClose: () => void; onSubmit: () => void }> = ({ open, handleClose, onSubmit }) => {
  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("");
  const [profession, setProfession] = useState("");

  const inputFields = [
    {
      label: "Full Name",
      type: "text",
      value: fullName,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setFullName(e.target.value),
    },
    {
      label: "Country",
      type: "text",
      value: country,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setCountry(e.target.value),
    },
    {
      label: "Profession",
      type: "text",
      value: profession,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setProfession(e.target.value),
    },
  ];

  return (
    <GenericModal
      open={open}
      handleClose={handleClose}
      title="Edit Information"
      inputFields={inputFields}
      onSubmit={onSubmit}
      submitLabel="Update"
      cancelLabel="Cancel"
    />
  );
};

export default EditInfoModal;
