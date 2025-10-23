import React from "react";
import { Card, CardContent, Typography, Box, Divider } from "@mui/material";
import visibleIcon from "../../assets/svgs/visible.svg";
import { useSelector } from "react-redux";
import SkeletonTemplate from "../LoadingSkeleton/skeleton";

interface CustomCardProps {
  title: string;
  content: Array<{ label: string; value: string; date?: string }>;
}

const CustomCard: React.FC<CustomCardProps> = ({ title, content }) => {
  const loading = useSelector((state: any) => state.response.isLoading)
  return (
    loading === false ? <Card sx={{ borderRadius: "8px", boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)" }}>
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography
            sx={{ color: "#3F4254", fontSize: "18px", fontWeight: 700 }}
          >
            {title}
          </Typography>
          <Box sx={{ cursor: "pointer", mt: 1 }}>
            <img src={visibleIcon} alt="visible-icon" />
          </Box>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <ul style={{ paddingLeft: "16px", listStyleType: "disc", margin: 0 }}>
          {content.map((item, index) => (
            <li
              key={index}
              style={{
                marginBottom: index !== content.length - 1 ? "8px" : "0px",
                color: "black",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography
                    sx={{ color: "#3F4254", fontSize: "13px", fontWeight: 400 }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{ color: "#B5B5C3", fontSize: "12px", fontWeight: 400 }}
                  >
                    {item.value}
                  </Typography>
                </Box>
                {item.date && (
                  <Typography
                    sx={{ color: "#B5B5C3", fontSize: "10px", fontWeight: 400 }}
                  >
                    {item.date}
                  </Typography>
                )}
              </Box>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card> : <SkeletonTemplate type='card' />
  );
};

export default CustomCard;
