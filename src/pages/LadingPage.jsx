import React from 'react'
import { Link } from 'react-router-dom'

function LadingPage() {
  return (
    <div >
      <section style={{
        backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/030/470/225/non_2x/high-angle-view-of-business-people-working-with-laptop-and-documents-in-office-ai-generated-photo.jpg')",
        backgroundAttachment: "fixed",
        backgroundPosition: "top",
        backgroundSize: "cover",
        height: "500px"

      }} className='container-fluid'>
        <div className='row'>

          <div className='col-md-4 col-12'></div>
          <div className='col-md-4 col-12 border box-shadow py-5 rounded mt-5 text-center' style={{ backgroundColor: "rgb(255,255,255,0.3)" }}>
            <h2>Designed to get hired</h2><br />
            <p>Yours skills,your story,next job-all in one </p>
            <Link to={'/resumegenerator'}>
              <button className='btn btn-primary mt-3 text-light' style={{ backgroundColor: "purple" }}>Make your Resume</button>
            </Link>

          </div>
          <div className='col-md-4 col-12'></div>
        </div>
      </section>
      {/* Tools */}
      <section className='p-5'>
        <h2 className='text-center'>Tools</h2>
        <div className='row mt-5'>
          <div className='col-12 col-md-6'>
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h2>Cover Letters</h2>
            <p>Easily write professional cover letters.</p>
            <h2>Jobs</h2>
            <p>Automatically receive new and relvant job postings.</p>
            <h2>Applications</h2>
            <p>Effortlessly manage and track your job application in an organized manner.</p>
          </div>
          <div className='col-12 col-md-6'>
            <img src="https://cdn-images.zety.com/images/zety/landings/builder/in/resume-builder-template@3x.png" width="60%" alt="" />
          </div>
        </div>


      </section>
      {/* backgroung image */}
      <div>
        <section style={{
          backgroundImage: "url('https://mod-cdn.myoutdesk.com/wp-content/uploads/2023/01/two-employers-consulting-about-one-of-applicants-a-2023-11-27-05-01-19-utc-scaled.jpg')", backgroundAttachment: "fixed",
          backgroundPosition: "top",
          backgroundSize: "cover",
          height: "500px"
        }}>
        </section>
      </div>

      {/* testimony */}
      <div className='p-5'>
        <h2 className='text-center '>Testimony</h2>
        <div className='row'>
          <div className='col-12 col-md-6 p-5'>
            <h4>Trusted by professional worldwide.</h4>
            <p>At LiveCareer we don't just help you create resumes-we help you to land the job. Whenever you're a seasoned proffessional or just started out,our tools are designed to get results. </p>
            <p>In fact ,users who used LiveCareer reported getting hired on average of 48 days faster.</p>

            <p> Join thousands of job-seekers who've fast-tracked their careers with a resume that truly stands out.</p>
          </div>

          <div className='col-12 col-md-6 p-5'>
            {/* 1 */}
            <div className='row mt-2'>
              <div className='col-12 col-md-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVDVqc7P9ed3eQnjI6G0PN25Aj8eLoVEQyaA&s" className='w-100' alt="" />

              </div>
              <div className='col-12 col-md-3 ps-4'>
                <img src="https://media.istockphoto.com/id/939108006/photo/portrait-of-cute-girl.jpg?s=612x612&w=0&k=20&c=Zjv4R6a73O3S8JMF9rKsAdn8r4ON-nt90UDJHdSPV6M=" className='w-100 ' alt="" />
              </div>
              <div className='col-12 col-md-3'>
                <img src="https://t4.ftcdn.net/jpg/04/13/55/45/360_F_413554591_BQzOaigFwRTgpoXU8WLY6hhQZYzijQek.jpg" className='w-100' alt="" />
              </div>
              <div className='col-12 col-md-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROv-mn4P3T3gq0HYgKv-PyjNK7UkN-nnsrOA&s" className='w-100' alt="" />
              </div>

            </div>
            {/* 2 */}
            <div className='row mt-2'>
              <div className='col-12 col-md-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVDVqc7P9ed3eQnjI6G0PN25Aj8eLoVEQyaA&s"
                  className='w-100 mt-sm-2 mt-md-0' alt="" />
              </div>
              <div className='col-12 col-md-3 ps-4'>
                <img src="https://media.istockphoto.com/id/939108006/photo/portrait-of-cute-girl.jpg?s=612x612&w=0&k=20&c=Zjv4R6a73O3S8JMF9rKsAdn8r4ON-nt90UDJHdSPV6M=" className='w-100 mt-sm-2 mt-md-0' alt="" /></div>
              <div className='col-12 col-md-3'>
                <img src="https://t4.ftcdn.net/jpg/04/13/55/45/360_F_413554591_BQzOaigFwRTgpoXU8WLY6hhQZYzijQek.jpg" className='w-100 mt-sm-2 mt-md-0' alt="" />
              </div>
              <div className='col-12 col-md-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROv-mn4P3T3gq0HYgKv-PyjNK7UkN-nnsrOA&s" className='w-100 mt-sm-2 mt-md-0' alt="" />
              </div>
            </div>

            <div className='row mt-2'>
              <div className='col-12 col-md-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpWYRFqXu8QAP38VEcLXEwX_ZU-knbN17Avw&s"
                 className='w-100' height={'90px'} alt="" />
              </div>
              <div className='col-12 col-md-3 ps-4'>
                <img src="https://t4.ftcdn.net/jpg/04/13/55/45/360_F_413554591_BQzOaigFwRTgpoXU8WLY6hhQZYzijQek.jpg" className='w-100' height={'90px'} alt="" /></div>
              <div className='col-12 col-md-3'>
                <img src="https://media.istockphoto.com/id/939108006/photo/portrait-of-cute-girl.jpg?s=612x612&w=0&k=20&c=Zjv4R6a73O3S8JMF9rKsAdn8r4ON-nt90UDJHdSPV6M=" className='w-100' alt="" />
              </div>
              <div className='col-12 col-md-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVDVqc7P9ed3eQnjI6G0PN25Aj8eLoVEQyaA&s" className='w-100' alt="" />
              </div>
            </div>

           
          </div>
        </div>
      </div>

    </div>





  )
}

export default LadingPage



