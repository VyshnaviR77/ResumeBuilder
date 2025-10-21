import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

import Button from '@mui/material/Button';

import { RiFileDownloadLine } from "react-icons/ri";
import { FaBackward } from "react-icons/fa6";
import { VscHistory } from "react-icons/vsc";
import Edits from './Edits';
import { Link } from 'react-router-dom'

// make the pdf and image
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { addDownloadHistoryAPI } from '../services/allAPI';

function Preview({ userInput, finish, resumeId ,setUserInput}) {

    // in preview downlad dded cereated a state
    const [downLoadStatus, setDownLoadStatus] = useState(false)


    console.log(userInput);
// preview updateding function

//const [updateResume,setUpdateResume]=useState("")


    // function download button

    const downloadCV = async () => {
        console.log("inside download cv");

        // get element for taking screenshot
        try {
            const input = document.getElementById('result')


            const canvas = await html2canvas(input, { scale: 2 })
            const imgUrl = canvas.toDataURL("image/png")
            console.log(imgUrl);

            //   generate pdf 
            const pdf = new jsPDF()
            // get height and width of the pdf
            const pdfWidth = pdf.internal.pageSize.getWidth()
            const pdfHeight = pdf.internal.pageSize.getHeight()

            // place image in the pdf
            pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight)
            pdf.save('resume.pdf')

            // to get date and time 
            let toLocalTime = new Date()
            // console.log(toLocalTime.toLocaleString());
            const timeStamp = toLocalTime.toLocaleString()

            // add downloaded cv to history using api call

            try {
                const result = await addDownloadHistoryAPI({ ...userInput, imgUrl, timeStamp })
                console.log(result);
                setDownLoadStatus(true)

            }
            catch (err) {
                console.log(err);


            }
        }

        catch (err) {
            console.log("Error generated pdf", err);


        }

    }

    return (
        <>
            {
                userInput.personalData.name != "" &&
                <div>
                    {
                        finish &&
                        <Stack direction={'row'} sx={{ justifyContent: 'flex-end', paddingRight: "20px" }}>
                            {/* download */}
                            <button onClick={downloadCV} className='btn'>  <RiFileDownloadLine className='text-primary fs-3' /></button>
                            {
                                downLoadStatus &&
                                <>
                                    <div>
                                                <Edits resumeId={resumeId} setUpdateUserInput={setUserInput}/> 
                                    </div>

                                    {/* history */}
                                    <Link to={'/History'}> <button className='btn'><VscHistory className='text-primary fs-3' /></button></Link>
                                </>
                            }

                            {/* back button */}
                            <Link to={'/resumegenerator'}> <button className='btn'> <FaBackward className='text-primary fs-3' /></button></Link>



                        </Stack>
                    }

                    <Box id='result' component="section" sx={{ p: 2, textAlign: "center", marginTop: "55px" }}>
                        <Paper elevation={3} sx={{ p: 2 }}>
                            <h2>{userInput.personalData.name}</h2>
                            <h5>{userInput.personalData.jobTitle}</h5>
                            <p><span>{userInput.personalData.phone}</span>|<span>{userInput.personalData.email}</span>|<span>{userInput.personalData.location}</span></p>
                            <p>
                                <a href="">{userInput.personalData.github}</a>|
                                <a href="">{userInput.personalData.linkedin}</a>|
                                <a href="">{userInput.personalData.portfolio}</a>
                            </p>
                            <Divider sx={{ fontSize: "20px" }}>Summary</Divider>
                            <p className='text-start'>{userInput.summary} </p>
                            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }} >Education</Divider>
                            <h5>Qualification</h5>
                            <p><span>{userInput.education.cousre}</span>|<span>{userInput.education.college}</span>|<span>{userInput.education.university}</span>|<span>{userInput.education.year} </span></p>
                            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }} >Professional Experience</Divider>
                            <h5>User Job</h5>
                            <p><span>{userInput.experience.jobRole}</span>|<span>{userInput.experience.company}</span>|<span>{userInput.experience.jobLocation}</span>|<span>{userInput.experience.duration}  </span></p>
                            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }} >Skills</Divider>

                            {/* button in material ui stack */}
                            <Stack direction={"row"} sx={{ flexWrap: "wrap", gap: "10px" }} spacing={2}>
                                {
                                    userInput.skill.map(skill => (
                                        <Button key={skill} variant="contained">{skill}</Button>
                                    ))
                                }


                            </Stack>
                        </Paper >
                    </Box>
                </div>
            }

        </>
    )
}

export default Preview
