
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaRegEdit } from "react-icons/fa";
import TextField from '@mui/material/TextField';
import { IoMdClose } from "react-icons/io";
import { getSingleResumeAPI } from '../services/allAPI';
import { useEffect } from 'react';
import { editResumeAPi } from '../services/allAPI';

import swal from 'sweetalert';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight: "80vh",
    overflow: "auto",  //use  the modal to diaplay the all the details
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

function Edits({ resumeId, setUpdateUserInput }) {
    console.log(resumeId);

    const [open, setOpen] = React.useState(false);

    // state for hols the data
    const [userInput, setUserInput] = React.useState({})
    const [userSkill, setUserSkill] = React.useState("")

    useEffect(() => {

        resumeId && getsingleData()
    }, [resumeId])


    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);



    const getsingleData = async () => {
        try {
            const result = await getSingleResumeAPI(resumeId)
            console.log(result);
            setUserInput(result?.data)


        }
        catch (err) {
            console.log(err);

        }
    }
    const addskill = () => {
        if (userSkill) {
            if (userInput?.skill?.includes(userSkill)) {
                alert("skill already added..add  another one")

            }
            else {
                setUserInput({ ...userInput, skill: [...userInput.skill, userSkill] })
            }
            setUserSkill('')
        }
    }
    const removeSkill = (skill) => {
        setUserInput({ ...userInput, skill: userInput.skill.filter(sk => sk != skill) })
    }

    const editResume = async () => {
        try {
            const result = await editResumeAPi(resumeId, userInput)
            console.log(result);

            swal("Success", "Resume Generated Successfully", "success");
            handleClose()
            setUpdateUserInput(result?.data)



        }
        catch (err) {
            console.log(err);

        }
    }

    return (
        <div>
            <button onClick={handleOpen} className='btn'><FaRegEdit className='text-primary fs-3' /></button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Edit Details
                    </Typography>
                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        {/* personal details */}
                        <h3>Personal Details</h3>
                        <div className='d-flex flex-column'>
                            {/* <TextField id="standard-name" label="Full name" variant="standard" /> */}
                            {/* <TextField id="standard-job" label="Job Title" variant="standard" /> */}
                            {/* <TextField id="standard-loaction" label="Loaction" variant="standard" /> */}

                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })}
                                id="standard-name"
                                label="Full name"
                                variant="standard"
                                value={userInput?.personalData?.name} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobTitle: e.targetvalue } })} id="standard-job"
                                label="Job Title"
                                variant="standard"
                                value={userInput?.personalData?.jobTitle} />

                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })}
                                id="standard-loaction"
                                label="Loaction"
                                variant="standard"
                                value={userInput?.personalData?.location} />
                        </div>
                        {/* contact */}
                        <h3 className='mt-4'>Contact Details</h3>
                        <div className='d-flex flex-column'>
                            {/* <TextField id="standard-email" label="Email" variant="standard" /> */}
                            {/* <TextField id="standard-phone" label="Phone Number" variant="standard" /> */}
                            {/* <TextField id="standard-github" label="Github  profileLink" variant="standard" /> */}
                            {/* <TextField id="standard-linkedin" label="Linkelin profile Link" variant="standard" /> */}
                            {/* <TextField id="standard-portfoilo" label="Portfoilo  Link" variant="standard" /> */}

                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, email: e.target.value } })} id="standard-email"
                                label="Email"
                                variant="standard"
                                value={userInput?.personalData?.email} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, phone: e.target.value } })} id="standard-phone"
                                label="Phone Number"
                                variant="standard"
                                value={userInput?.personalData?.phone} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, github: e.target.value } })} id="standard-github"
                                label="Github  profileLink"
                                variant="standard"
                                value={userInput?.personalData?.github} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, linkedin: e.target.value } })}
                                id="standard-linkedin"
                                label="Linkelin profile Link"
                                variant="standard"
                                value={userInput?.personalData?.linkedin} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, portfolio: e.target.value } })}
                                id="standard-portfoilo"
                                label="Portfoilo  
                             Link" variant="standard"
                                value={userInput?.personalData?.portfolio} />

                        </div>

                        {/* education */}
                        <h3 className='mt-4'>Education Details</h3>
                        <div className='d-flex flex-column'>
                            {/* <TextField id="standard-name" label="Cousre Name" variant="standard" /> */}
                            {/* <TextField id="standard-college" label="College Name" variant="standard" /> */}
                            {/* <TextField id="standard-university" label="Univiersity" variant="standard" /> */}
                            {/* <TextField id="standard-year" label="Year of passing" variant="standard" /> */}

                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, cousre: e.target.value } })} id="standard-name"
                                label="Cousre Name"
                                variant="standard"
                                value={userInput?.education?.cousre} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })} id="standard-college"
                                label="College Name"
                                variant="standard"
                                value={userInput?.education?.university} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })} id="standard-university"
                                label="Univiersity"
                                variant="standard"
                                value={userInput?.education?.college} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })} id="standard-year"
                                label="Year of passing"
                                variant="standard"
                                value={userInput?.education?.year} />
                        </div>


                        {/* skill */}
                        <h3 className='mt-4'>Professional  Details</h3>
                        <div className='d-flex flex-column'>
                            {/* <TextField id="standard-intership" label="Job or Intership" variant="standard" /> */}
                            {/* <TextField id="standard-company" label="Company Name" variant="standard" /> */}
                            {/* <TextField id="standard-loaction" label="Loaction" variant="standard" /> */}
                            {/* <TextField id="standard-duration" label="Duration" variant="standard" /> */}

                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} id="standard-intership"
                                label="Job or Intership"
                                variant="standard"
                                value={userInput?.experience?.jobRole} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="standard-company"
                                label="Company Name"
                                variant="standard"
                                value={userInput?.experience?.company} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} id="standard-loaction"
                                label="Loaction"
                                variant="standard"
                                value={userInput?.experience?.jobLocation} />
                            <TextField
                                onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="standard-duration"
                                label="Duration"
                                variant="standard"
                                value={userInput?.experience?.duration} />
                        </div>
                        {/* skills */}
                        <h3 className='mt-4'>Skills</h3>
                        {/* <div className='d-flex  align-items-center  justify-content-between'> */}
                        {/* <TextField sx={{ width: "90%" }} id="standard-name" label="Add skill" variant="standard" /> */}
                        {/* <button className='btn btn-primary'>Add</button> */}



                        <div className='d-flex  align-items-center  justify-content-between'>
                            <input value={userSkill  } onChange={(e) => setUserSkill(e.target.value)} type="text" className='form-control' placeholder='Add Skill' />
                            <button onClick={addskill}
                                className='btn btn-primary'>Add
                            </button>
                        </div>

                        {/* </div> */}
                        <h4 className='mt-3'>Added Skills:</h4>
                        {/* <div className='d-flex flex-wrap my-3'> */}
                        {/* <span className='btn btn-primary'> React <button className='btn text-light '> */}
                        {/* <IoMdClose className='fs-4' /> */}
                        {/* </button> */}
                        {/* </span> */}

                        <div className='d-flex flex-wrap my-3'>
                            {
                                userInput?.skill?.length > 0 ?
                                    userInput?.skill?.map(skill => (
                                        <span className='btn btn-primary m-1 d-flex align-items-center justify-content-center'>{skill}
                                            <button className='btn text-light ' onClick={() => removeSkill(skill)} >
                                                <IoMdClose className='fs-4' />
                                            </button>
                                        </span>
                                    ))
                                    :
                                    <span>NIL</span>
                            }
                        </div>

                        {/* </div> */}


                        {/* summary */}
                        <h3 className='mt-4'>Professional Summary</h3>
                        <div className='d-flex flex-column'>
                            <TextField multiline rows={4} id="standard-summary" label="write a short summary of yourself" variant="standard" />
                        </div>


                    </Typography>
                    <button className='btn btn-primary m-3  ' onClick={editResume}>UPDATE</button>
                </Box>
            </Modal>
        </div>
    )
}

export default Edits
