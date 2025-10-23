import { Box, Typography } from '@mui/material';
import GenericButton from '../GenericBtn/GlobalBtn';
import memberDetailImg from "../../assets/svgs/member-detail-page.svg";

interface ContactDetail {
    icon: string;
    label: string;
}

interface MemberDetailsProps {
    contactDetails: ContactDetail[]; 
}

function MemberDetails({ contactDetails }: MemberDetailsProps) {
    const safeContactDetails = contactDetails || [];

    return (
        <Box
            sx={{
                bgcolor: "white",
                p: "30px 40px",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                gap: { lg: "50px", md: "30px", xs: "20px" },
            }}
        >
            <img src={memberDetailImg} alt="memberDetailImg" />
            <Box width={"100%"}>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "20px",
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontSize: { lg: "24px", md: "20px", sm: "18px", xs: "16px" },
                            fontWeight: 600,
                        }}
                    >
                        Blake Fielding
                    </Typography>
                    <Typography
                        variant="h4"
                        sx={{
                            fontSize: { lg: "15.25", md: "15px", sm: "14px", xs: "12px" },
                            fontWeight: 500,
                            color: "#7E8299",
                        }}
                    >
                        (Member ID)
                    </Typography>
                </Box>
                <Box
                    sx={{
                        mt: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        flexWrap: "wrap",
                        gap: "20px",
                    }}
                >
                    {safeContactDetails.length > 0 ? (
                        safeContactDetails.map((item: ContactDetail, index: number) => (
                            <Box
                                sx={{ display: "flex", alignItems: "center", gap: "9px" }}
                                key={index}
                            >
                                <img src={item.icon} alt={item.icon} />
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontSize: {
                                            lg: "16.08",
                                            md: "15px",
                                            sm: "14px",
                                            xs: "12px",
                                        },
                                        fontWeight: 500,
                                        color: "#7E8299",
                                    }}
                                >
                                    {item.label || 'N/A'}
                                </Typography>
                            </Box>
                        ))
                    ) : (
                        <Typography
                            variant="body2"
                            sx={{
                                fontSize: {
                                    lg: "16.08",
                                    md: "15px",
                                    sm: "14px",
                                    xs: "12px",
                                },
                                fontWeight: 500,
                                color: "#7E8299",
                            }}
                        >
                            N/A
                        </Typography>
                    )}
                    <GenericButton
                        label="View"
                        sx={{
                            width: "100%",
                            maxWidth: "127px",
                            height: "37px",
                            bgcolor: "#F24769",
                            fontSize: "14px",
                            textTransform: "capitalize",
                            color: "white",
                            borderRadius: "5px",
                            "&:hover": {
                                bgcolor: "#F24769",
                            }
                        }}
                    />
                </Box>
            </Box>
        </Box>
    )
}

export default MemberDetails;
