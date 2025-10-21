import React from 'react'

import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <div style={{ height: "50vh" }} className='d-flex align-items-center justify-content-center my-5 flex-column'>
      <img src="https://static.vecteezy.com/system/resources/thumbnails/025/793/044/small_2x/monitoring-trends-bw-error-404-animation-buying-stocks-error-message-gif-motion-graphic-price-prediction-on-business-platform-animated-character-outline-4k-isolated-on-white-background-video.jpg" width={'400px'} alt="" />
      <h1>Page Not found</h1>
      <h5 className='my-4'>Sorry, we could'nt find the page</h5>
      <Link to={'/'} className='btn  text-light' style={{backgroundColor:"purple"}}>Back to Home
      </Link>
    </div>
  )
}

export default PageNotFound
