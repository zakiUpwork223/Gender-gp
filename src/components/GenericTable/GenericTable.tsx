import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  Box,
} from "@mui/material";
import SortIcon from "../../assets/svgs/sort-icon.svg";
import SkeletonTemplate from "../LoadingSkeleton/skeleton";
import HeaderIcon from '../../assets/svgs/header-icon.svg';

interface Heading {
  name: string;
  icon?: string;
  idicon?: string;
}

interface TableProps {
  headings: Heading[];
  data: Record<string, any>[];
  column: Array<
    string | ((element: Record<string, any>, index: number) => React.ReactNode)
  >;
  loading?: boolean
  handleItem?: (item: any) => void
}

const GenericTable: React.FC<TableProps> = ({ headings, data, column, loading, handleItem }) => {
  
  return (
    <TableContainer
      component={Paper}
      sx={{
        overflowX: 'auto',
        height: '100%',
        '&::-webkit-scrollbar': {
          height: '4px',
          width: '4px',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#F24769',
          borderRadius: '10px',
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: '#EEEEEE',
        },
        boxShadow: 'none',
      }}
    >
    {loading ? <SkeletonTemplate type='table' rowsNum={3} tabsNum={19} /> : 
      <Table
        sx={{
          minWidth: '100%',
          backgroundColor: 'transparent',
          boxShadow: 'none',
        }}
      >
        <TableHead>
          <TableRow sx={{ backgroundColor: 'transparent' }}>
            {headings.map((heading, index) => (
              <TableCell
                key={index}
                sx={{
                  color: '#7B7B7B',
                  fontSize: '10px',
                  paddingBottom: '8px',
                  whiteSpace: 'nowrap',
                  bgcolor: '#F5F5F5',
                  borderRight: '3px solid white',
                  textTransform: 'uppercase',
                  '&:last-child': {
                    borderRight: '0px',
                  },
                  py: '8px',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '15px',
                  }}
                >
                  {heading.name}
                  {heading.icon && <img src={SortIcon} alt="Sort" />}
                  {heading.idicon && <img src={HeaderIcon} alt="ID" />}
                </Box>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((element, rowIndex) => (
            <TableRow
              key={rowIndex}
              sx={{
                backgroundColor: rowIndex % 2 === 0 ? 'transparent' : '#FFFFFF1A',
                color: 'white',
              }}
            >
              {column.map((item, colIndex) => (
                <TableCell
                  key={colIndex}
                  sx={{
                    fontWeight: '500',
                    fontSize: '11px',
                    whiteSpace: 'nowrap',
                    color: '#393939',
                  }}
                  onClick={() => {
                    handleItem && handleItem(element)
                  }}
                >
                  {typeof item === 'string'
                    ? element[item]
                    : item(element, rowIndex)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>}
    </TableContainer>
  );
};

export default GenericTable;
