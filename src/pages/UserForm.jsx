import React, { useState } from 'react'

import Preview from '../components/Preview'
import Steps from '../components/Steps'

function UserForm() {
  const [userInput, setUserInput] = React.useState({
    personalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedin: "",
      portfolio: ""
    },
    education: {
      cousre: "",
      university: "",
      college: "",
      year: ""
    },
    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skill: [],
    summary: ""
  })

  // state for Finish
  const [finish, setfinish] = useState(false)

  // state for holding step  resuem-id
  const [resumeId,setResumeId]= useState("")


  return (
    <>
      {
        finish ?
          <div className="container-fluid my-5">
            <div className="row">
              <div className="col-md-3"></div>
              <div className="col-md-6">
                <Preview resumeId={resumeId} userInput={userInput} finish={finish} setUserInput={setUserInput}/>
              </div>
              <div className="col-md-3"></div>
            </div>
          </div>

          :

          <div className='container'>
            <div className='row p-5'>
              <div className='col-lg-6'>
                <Steps userInput={userInput} setUserInput={setUserInput} setfinish={setfinish} setResumeId={setResumeId} />
              </div>
              <div className='col-lg-6'>
                <Preview userInput={userInput} />
              </div>
            </div>
          </div>
      }
    </>
  )
}


export default UserForm
