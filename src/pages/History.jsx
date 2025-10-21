import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

import Button from '@mui/material/Button';
import { MdDelete } from "react-icons/md";
import { getDownloadHistoryAPI } from '../services/allAPI';

import { deleteHistoryAPI } from '../services/allAPI';

function History() {
  const [resume, setResume] = useState({})
  useEffect(() => {
    getHistory()

  }, [])
  const getHistory = async () => {
    try {
      const result = await getDownloadHistoryAPI()
      console.log(result);
      setResume(result.data)

    }
    catch (err) {
      console.log(err);

    }
  }
  // delete history function for api
  const handledeleteHistory=async(id)=>{
    try{
      await deleteHistoryAPI(id)
      getHistory()
    }
    catch(err){
      console.log(err);
      
    }

  }
  return (
    <div className='text-center my-5'>
      <h1>Resume Downloaded History</h1>
      <Link style={{ marginTop: "-90px" }} className='float-end me-5 text-decoration-none' to={'/*'}>Back
      </Link>

      <div className='row'>
        {
         resume?.length>0?
         resume?.map(res=>(
        <div className='col-md-4 mt-4'> 
          <Box component="section" sx={{ p: 2, textAlign: "center", marginTop: "25px",height:"500px" }} className='border rounded shadow'>
            <div className='d-flex align-items-center justify-content-around'>
              <h6 className='text-start'>Review At: <br />{res?.timeStamp}</h6>
                 <button onClick={() => handledeleteHistory(res?.id)} className='btn text-danger fs-3'><MdDelete /></button>
            </div>
            <div className='border rounded p-3'>
                 <img src={res?.imgUrl} alt="resume.img" className='img-fluid' />
            </div>
            {/* <Paper elevation={3} sx={{ p: 2 }}> */}
              {/* <h2>Name</h2> */}
              {/* <h5>Job Title</h5> */}
              {/* <p><span>Phone</span>|<span>Email</span>|<span>Location</span></p> */}
              {/* <p> */}
                {/* <a href="">GITHUB</a>| */}
                {/* <a href="">LINKLEDIN</a>| */}
                {/* <a href="">PORTFOLIO</a> */}
              {/* </p> */}
              {/* <Divider sx={{ fontSize: "20px" }}>Summary</Divider> */}
              {/* <p className='text-start'>User summary</p> */}
              {/* <Divider sx={{ fontSize: "20px", marginBottom: "10px" }} >Education</Divider> */}
              {/* <h5>Qualification</h5> */}
              {/* <p><span>College</span>|<span>University</span>|<span>Year </span></p> */}
              {/* <Divider sx={{ fontSize: "20px", marginBottom: "10px" }} >Professional Experience</Divider> */}
              {/* <h5>User Job</h5> */}
              {/* <p><span>Company</span>|<span>Location</span>|<span>Duration </span></p> */}
              {/* <Divider sx={{ fontSize: "20px", marginBottom: "10px" }} >Skills</Divider> */}
              {/* button in material ui stack */}
              {/* <Stack direction={"row"} sx={{ flexWrap: "wrap", gap: "10px" }} spacing={2}> */}
                {/* <Button variant="contained">User skill</Button> */}
              {/* </Stack> */}
            {/* </Paper > */}
          </Box>
        </div>))

:
          <h3 className='text-danger fw-bold my-3'>History is not Available</h3>
         }
      </div>
    </div>
  )
}

export default History
