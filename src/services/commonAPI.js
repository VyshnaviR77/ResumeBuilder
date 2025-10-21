import axios from "axios";

const commonAPI = async (httpMethod, url, reqBody) => {

    // placed all in a variable
    const reqconfig = {
        method: httpMethod,
        url,
        data: reqBody
    }


    return await axios(reqconfig).then(res => {
        return res   
    }).catch(err => {
        return err
    })
}
export default commonAPI