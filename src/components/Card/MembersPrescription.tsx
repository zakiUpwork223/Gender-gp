import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  Card,
  CardContent,
  Divider,
} from "@mui/material";

import calenderIcon from "../../assets/svgs/calender-icon.svg";
import emailIcon from "../../assets/svgs/email-icon.svg";
import phoneIcon from "../../assets/svgs/smartphone.svg";
import mapIcon from "../../assets/svgs/map-pin.svg";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch } from "../../redux/store";
import { response } from "../../redux/slices/slice";
import MemberDetails from "./MemberDetail";
import SkeletonTemplate from "../LoadingSkeleton/skeleton";


const MemberPrescription: React.FC = () => {
  const { email } = useParams()
  const [patient, setPatient] = useState<any>(null)
  const data = useSelector((state: any) => state.response.data)
  const loading = useSelector((state: any) => state.response.isLoading)

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (email) {
      dispatch(response({ email }))
    }
  }, [])

  useEffect(() => {
    if (loading == false) {
      if (data.output) {
        if (data.output.patient_detail && data.output.patient_detail.length > 0) {
          setPatient(data.output.patient_detail[0])
        }
      }
    }

    return () => {
      setPatient(null)
    }
  }, [data, loading])

  const contactDetails = [
    {
      icon: calenderIcon,
      label: patient?.dob,
    },
    {
      icon: emailIcon,
      label: patient?.email_address,
    },
    {
      icon: phoneIcon,
      label: patient?.phone_number,
    },
    {
      icon: mapIcon,
      label: `${patient?.city || ''}, ${patient?.country || ''}`,
    },
  ];
  return (
    <Box>
      {loading === false ? <MemberDetails contactDetails={contactDetails} /> : <SkeletonTemplate type='lines' />}
      <Card  sx={{ margin : "10px 0 10px 0", maxHeight: "200px" }}>
        {loading === false ? <CardContent>
          <Typography sx={{ fontSize: "18px", fontWeight: 700 }}>
            Member's Last Prescription
          </Typography>
          <Divider sx={{ mt: 1 }} />
          <Box display="flex" justifyContent="space-between">
            <Box>
              <List>
                <ListItem>
                  <Box>
                    <Typography variant="body2">Date issued:</Typography>
                    <Typography color="#B5B5C3">12/02/2024</Typography>
                  </Box>
                </ListItem>
                <ListItem>
                  <Box>
                    <Typography variant="body2">Another Date:</Typography>
                    <Typography color="#B5B5C3">some date here</Typography>
                  </Box>
                </ListItem>
              </List>
            </Box>
            <Box>
              <List>
                <ListItem>
                  <Box>
                    <Typography variant="body2" >What meds were on it:</Typography>
                    <Box>
                      <Typography color="#B5B5C3">Medicine 1</Typography>
                      <Typography color="#B5B5C3">Medicine 2</Typography>
                      <Typography color="#B5B5C3">Medicine 3</Typography>
                    </Box>
                  </Box>
                </ListItem>
              </List>
            </Box>
            <Box>
              <List>
                <ListItem>
                  <Box>
                    <Typography variant="body2">How it was dispensed:</Typography>
                    <Typography color="#B5B5C3">Paper</Typography>
                  </Box>
                </ListItem>
              </List>
            </Box>
          </Box>
        </CardContent> : <SkeletonTemplate type='lines' />}
      </Card>
    </Box>
  );
};

export default MemberPrescription;
