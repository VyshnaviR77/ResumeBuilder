import React from 'react'
import { FaFileAlt } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom'

function ResumeGenerator() {
  return (
    <div className='container  '>
      <h4 className='text-center mt-4'>Create a job-winning Resume in minutes</h4>
      <div className='row p-5' >
        <div className='col-lg-5 p-5  border border-2 rounded shadow text-center ' style={{ backgroundColor: "rgb(255,255,255,0.5)" }} >
          <h2><FaFileAlt style={{ color: "blue" }} /></h2>
          <h3>Add Your Information</h3>
          <p>Add pre-written examples step-1 to each section</p>
          <h2>Step 1</h2>
        </div>

        <div className='col-lg-2'>

        </div>


        <div className='col-lg-5 p-5  border border-2 rounded shadow text-center ' style={{ backgroundColor: "rgb(255,255,255,0.5)" }} >
          <h3 ><FaFileDownload style={{ color: "red" }} /></h3>
          <h3>Download Your Resume</h3>
          <p>download and start applying</p>
          <h2>Step 2</h2>
        </div>

      </div>
      <div className='text-center  m-5'>
        <Link to={'/form'}>
          <button className='btn text-light border border-2 rounded ' style={{ backgroundColor: "purple" }}> LET'S START</button>
        </Link>
       
     </div>

    </div>
  )
}

export default ResumeGenerator
