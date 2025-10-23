import { Box, TableCell, TableRow } from "@mui/material";
import Skeleton from '@mui/material/Skeleton';

interface SkeletonInterface {
    type: string
    rowsNum?: number
    tabsNum?: number
}

function SkeletonTemplate({ type, rowsNum, tabsNum }: SkeletonInterface) {
    console.log("table props", type,rowsNum, tabsNum)
    return (
        <Box>
            {
                type === 'lines' && <Box sx={{
                    bgcolor: "white",
                    borderRadius: "4px",
                    padding: 2,
                    maxWidth: '100%',
                }}>
                    <Skeleton />
                    <Skeleton />
                    <Skeleton />
                </Box>
            }

            {
                type === 'card' &&
                <Box>
                    <Skeleton variant="rectangular" width={300} height={200} />
                    <Skeleton width={300}/>
                </Box>
            }

            {
            type === 'table' && [...Array(rowsNum)].map((_, rowIndex) => (
                <TableRow key={rowIndex}>
                        <TableCell>
                            <Skeleton width='25vw' height={50} animation="wave" variant="text" />
                        </TableCell>

                        <TableCell>
                            <Skeleton width='25vw' height={50} animation="wave" variant="text" />
                        </TableCell>

                        <TableCell>
                            <Skeleton width='25vw' height={50} animation="wave" variant="text" />
                        </TableCell>
                </TableRow>
            ))
            }
        </Box>
    )
}

export default SkeletonTemplate