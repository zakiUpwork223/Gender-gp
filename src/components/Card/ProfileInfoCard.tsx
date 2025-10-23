import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  IconButton,
  Box,
} from "@mui/material";
import Camera from "../../assets/svgs/camera.svg";
import ProfileImg from "../../assets/svgs/profile-img.svg";
import GenericButton from "../GenericBtn/GlobalBtn";
import EditIcon from "../../assets/svgs/Edit.svg";
import EditInfoModal from "../../pages/ProfileSetting/EditInfoModal";

const ProfileInfoCard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 2,
        position: "relative",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Avatar
          sx={{ width: 147, height: 154 }}
          src={ProfileImg}
          alt="Profile Picture"
        />
        <IconButton
          sx={{ position: "absolute", marginLeft: "100px", marginTop: "130px" }}
        >
          <img src={Camera} alt="Camera" />
        </IconButton>
        <CardContent sx={{ marginLeft: 2 }}>
          <Typography
            sx={{ fontSize: "24px", fontWeight: 600, color: "#393939" }}
          >
            Full Name
          </Typography>
          <Typography sx={{ fontSize: "14px", color: "#7B7B7B" }}>
            Profession
          </Typography>
          <Typography sx={{ fontSize: "14px", color: "#7B7B7B" }}>
            City, State, Country
          </Typography>
        </CardContent>
      </Box>
      <GenericButton
        label="Edit"
        icon={EditIcon}
        iconPosition="after"
        iconHeight="10px"
        iconWidth="10px"
        sx={{
          width: "78px",
          height: "37px",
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
        onClick={handleOpenModal} 
      />
      <EditInfoModal
        open={isModalOpen}
        handleClose={handleCloseModal}
      />
    </Card>
  );
};

export default ProfileInfoCard;
