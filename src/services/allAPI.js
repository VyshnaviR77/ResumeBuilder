import BASEURL from "./server_url";
import commonAPI from "./commonAPI";


// add resume-POST : called in step component

export const addResumeAPI = async (resume) => {
  return await commonAPI('POST', `${BASEURL}/resume`, resume)
}




// EDIT resume-PUT
export const editResumeAPi = async (id,resume) => {
  return await commonAPI('PUT', `${BASEURL}/resume/${id}`, resume)
}

// add history- POST
export const addDownloadHistoryAPI = async (history) => {
  return await commonAPI('POST', `${BASEURL}/history`, history)
}
// GET History- GET
export const getDownloadHistoryAPI=async()=>{
  return await commonAPI('GET', `${BASEURL}/history`,{})
}
//  DELETE history - DELETE
export const deleteHistoryAPI=async(id)=>{
  return await commonAPI("DELETE", `${BASEURL}/history/${id}`,{})
}

// get id from resume
export const getSingleResumeAPI = async (id) => {
  return await commonAPI('GET', `${BASEURL}/resume/${id}`, {})
}



