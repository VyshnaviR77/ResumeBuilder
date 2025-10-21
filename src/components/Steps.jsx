import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { IoMdClose } from "react-icons/io";
// sweetalert import
import swal from 'sweetalert';
import { addResumeAPI } from '../services/allAPI';


const steps = ['Basics Information', 'Contact Details', 'Education details', 'Work Experience', 'Skills &Certificate', 'Review & Submit']



function Steps({ userInput, setUserInput, setfinish, setResumeId }) {
    // user information hold state
    // const [userInput, setUserInput] = React.useState({
    // personalData: {
    // name: "",
    // jobTitle: "",
    // location: "",
    // email: "",
    // phone: "",
    // github: "",
    // linkedin: "",
    // portfolio: ""
    // },
    // education: {
    // cousre: "",
    // university: "",
    // college: "",
    // year: ""

    // },
    // experience: {
    // jobRole: "",
    // company: "",
    // jobLocation: "",
    // duration: ""
    // },
    // skill: [],
    // summary: ""

    // })
    console.log(userInput);

    // skills
    const userSkillRef = React.useRef([])
    const addSkill = (inputSkill) => {
        if (inputSkill) {
            if (userInput.skill.includes(inputSkill)) {
                alert("skills already added")
            }
            else {
                setUserInput({ ...userInput, skill: [...userInput.skill, inputSkill] })
                // remove the text after it enter
                userSkillRef.current.value = ""
            }
        }
    }

    // remove skill
    const removeSkill = (skills) => {
        setUserInput({ ...userInput, skill: userInput.skill.filter(sk => sk != skills) })
    }

    // api calls finsih work
    const handleResume = async () => {
        //alert ("api call")
        const  {name, jobTitle, location }= userInput.personalData
        if (name && jobTitle && location) {
            try {
                const result = await addResumeAPI(userInput)
                console.log(result);
                swal("Success","Resume Generated Successfully","success");
                setfinish(true)
                setResumeId(result?.data?.id)

            }
            catch (err) {
                console.log(err);
                setfinish(false)

            }
        }
        else {
            alert("please fill the form")
        }
    }

    const skillsSuggestionsArray = ['REACT', 'ANGULAR', 'NODE.JS', 'EXPRESS', 'MONGODB', 'GIT', 'HTML', 'BOOTSTRAP', 'TAILWIND']
    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());
    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };

    // render the content corresponding the array index
    const renderArrayStepContent = (stepCount) => {
        switch (stepCount) {
            case 0:
                return (
                    <div>
                        <h3>Personal Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, name: e.target.value } })} id="standard-name" label="Full name" variant="standard" value={userInput.personalData.name} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, jobTitle: e.target.value } })} id="standard-job" label="Job Title" variant="standard" value={userInput.personalData.jobTitle} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, location: e.target.value } })} id="standard-loaction" label="Loaction" variant="standard" value={userInput.personalData.location} />
                        </div>
                    </div>
                )
            case 1:
                return (
                    <div>
                        <h3>Contact Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, email: e.target.value } })} id="standard-email" label="Email" variant="standard" value={userInput.personalData.email} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, phone: e.target.value } })} id="standard-phone" label="Phone Number" variant="standard" value={userInput.personalData.phone} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, github: e.target.value } })} id="standard-github" label="Github  profileLink" variant="standard" value={userInput.personalData.github} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, linkedin: e.target.value } })} id="standard-linkedin" label="Linkelin profile Link" variant="standard" value={userInput.personalData.linkedin} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, personalData: { ...userInput.personalData, portfolio: e.target.value } })} id="standard-portfoilo" label="Portfoilo  Link" variant="standard" value={userInput.personalData.portfolio} />

                        </div>
                    </div>
                )
            case 2:
                return (
                    <div>
                        <h3>Education Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, cousre: e.target.value } })} id="standard-name" label="Cousre Name" variant="standard" value={userInput.education.cousre} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, university: e.target.value } })} id="standard-college" label="College Name" variant="standard" value={userInput.education.university} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, college: e.target.value } })} id="standard-university" label="Univiersity" variant="standard" value={userInput.education.college} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, education: { ...userInput.education, year: e.target.value } })} id="standard-year" label="Year of passing" variant="standard" value={userInput.education.year} />
                        </div>
                    </div>
                )
            case 3:
                return (
                    <div>
                        <h3>Professional  Details</h3>
                        <div className='d-flex flex-column'>
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} id="standard-intership" label="Job or Intership" variant="standard" value={userInput.experience.jobRole} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="standard-company" label="Company Name" variant="standard" value={userInput.experience.company} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} id="standard-loaction" label="Loaction" variant="standard" value={userInput.experience.jobLocation} />
                            <TextField onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="standard-duration" label="Duration" variant="standard" value={userInput.experience.duration} />
                        </div>
                    </div>
                )
            case 4:
                return (
                    <div>
                        <h3>Skills</h3>
                        <div className='d-flex  align-items-center  justify-content-between'>
                            {/* <TextField ref={userSkillRef} sx={{ width: "90%" }} id="standard-name" label="Add skill" variant="standard" /> */}

                            {/* ref attribute set for the skills */}
                            <input ref={userSkillRef} type="text" className='form-control' placeholder='Add Skill' />
                            <button onClick={() => addSkill(userSkillRef.current.value)}
                                className='btn btn-primary'>Add
                            </button>
                        </div>

                        <h3 className='mt-3'>Suggestions:</h3>
                        <div className='d-flex flex-wrap my-3'>
                            {
                                skillsSuggestionsArray.map(userSkill => (
                                    <Button onClick={() => addSkill(userSkill)} className='m-1' key={userSkill} variant="outlined">{userSkill}
                                    </Button>
                                )
                                )

                            }
                            {/* <Button variant="outlined">Skills</Button> */}
                        </div>

                        <h4 className='mt-3'>Added Skills:</h4>
                        <div className='d-flex flex-wrap my-3'>
                            {
                                userInput.skill.length > 0 ?
                                    userInput.skill.map(skill => (
                                        <span className='btn btn-primary m-1 d-flex align-items-center justify-content-center'>{skill}
                                            <button className='btn text-light ' onClick={() => removeSkill(skill)}>
                                                <IoMdClose className='fs-4' />
                                            </button>
                                        </span>

                                    ))
                                    :
                                    <span>NIL</span>
                            }
                        </div>
                    </div>
                )
            case 5:
                return (
                    <div>
                        <h3>Proffessional Summary</h3>
                        <div className='d-flex flex-column'>
                            <TextField value={userInput.summary} onChange={(e) => setUserInput({ ...userInput, summary: e.target.value })} multiline rows={4} id="standard-summary" label="write a short summary of yourself" variant="standard" />
                        </div>
                    </div>
                )
        }
    }

    return (
        <Box sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep}>
                {steps.map((label, index) => {
                    const stepProps = {};
                    const labelProps = {};
                    if (isStepOptional(index)) {
                        labelProps.optional = (
                            <Typography variant="caption">Optional</Typography>
                        );
                    }
                    if (isStepSkipped(index)) {
                        stepProps.completed = false;
                    }
                    return (
                        <Step key={label} {...stepProps}>
                            <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length ? (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>
                        All steps completed - you&apos;re finished
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <Button onClick={handleReset}>Reset</Button>
                    </Box>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>

                    {/* view of each step */}
                    <Box>
                        {renderArrayStepContent(activeStep)}
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Button
                            color="inherit"
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            sx={{ mr: 1 }}
                        >
                            Back
                        </Button>
                        <Box sx={{ flex: '1 1 auto' }} />
                        {isStepOptional(activeStep) && (
                            <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                Skip
                            </Button>
                        )}

                        {/* edit into two buttons */}
                        {
                            activeStep === steps.length - 1 ?
                                // on finsish button api done using
                                <Button onClick={handleResume} >Finish</Button>

                                :
                                <Button onClick={handleNext}>Next
                                </Button>
                        }


                    </Box>
                </React.Fragment>
            )}
        </Box>
    )
}

export default Steps
