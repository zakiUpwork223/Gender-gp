import React from "react";
import { Box, Button, IconButton, Typography } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const GenericPagination: React.FC<PaginationProps> = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 4;
    let startPage = 1;
    let endPage = totalPages;

    if (totalPages > maxPagesToShow) {
      if (currentPage <= 3) {
        startPage = 1;
        endPage = maxPagesToShow;
      } else if (currentPage + 1 >= totalPages) {
        startPage = totalPages - (maxPagesToShow - 1);
        endPage = totalPages;
      } else {
        startPage = currentPage - 2;
        endPage = currentPage + 1;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <Button
          key={i}
          onClick={() => handlePageChange(i)}
          sx={{
            fontSize: "14px",
            color: i === currentPage ? "black" : "rgba(0, 0, 0, 0.6)",
            backgroundColor: i === currentPage ? "#F3F4F6" : "transparent",
            borderRadius: "4px",
            minWidth: "32px",
            height: "32px",
            "&:hover": {
              backgroundColor: "#F3F4F6",
              color: "black",
            },
          }}
        >
          {i}
        </Button>
      );
    }

    if (endPage < totalPages) {
      pageNumbers.push(
        <Typography
          key="ellipsis"
          sx={{
            fontSize: "14px",
            lineHeight: "32px",
          }}
        >
          ...
        </Typography>
      );
      pageNumbers.push(
        <Button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          sx={{
            fontSize: "14px",
            color: totalPages === currentPage ? "black" : "rgba(0, 0, 0, 0.6)",
            backgroundColor:
              totalPages === currentPage ? "#F3F4F6" : "transparent",
            borderRadius: "4px",
            minWidth: "32px",
            height: "32px",
            "&:hover": {
              backgroundColor: "#F3F4F6",
              color: "black",
            },
          }}
        >
          {totalPages}
        </Button>
      );
    }

    return pageNumbers;
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center">
      <IconButton
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous Page"
        sx={{
          backgroundColor: "#EF4565",
          color: "white",
          borderRadius: "4px",
          marginRight: "8px",
          padding: "10px 4px 10px 8px",
          "&:hover": {
            backgroundColor: "#EF4565",
            color: "white",
          },
          "&:active": {
            backgroundColor: "#EF4565",
            color: "white",
          },
          "&:disabled": {
            backgroundColor: "#EF4565",
            color: "white",
          },
        }}
      >
        <ArrowBackIosIcon sx={{ fontSize: "10px" }} />
      </IconButton>
      {renderPageNumbers()}
      <IconButton
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next Page"
        sx={{
          backgroundColor: "#EF4565",
          color: "white",
          borderRadius: "4px",
          padding: "10px 6px 10px 6px",
          marginLeft: "8px",
          "&:hover": {
            backgroundColor: "#EF4565",
            color: "white",
          },
          "&:active": {
            backgroundColor: "#EF4565",
            color: "white",
          },
          "&:disabled": {
            backgroundColor: "#EF4565",
            color: "white",
          },
        }}
      >
        <ArrowForwardIosIcon sx={{ fontSize: "10px" }} />
      </IconButton>
    </Box>
  );
};

export default GenericPagination;
