import   "bootstrap/dist/css/bootstrap.min.css"

import  {ArrowBarDown, SendFill} from "react-bootstrap-icons"
import { useEffect, useState } from "react"

import axios from "axios"

const Find = () => {
  //i think you must do useEffect when you are trying to get something from the DB
  const [email, setEmail] = useState("")
  const [fetchedEmail, setFetchedEmail] = useState("")
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
     const response =  await axios.get(`http://localhost:8800/contacts/${email}`)
     console.log(response.data[0])
     setFetchedEmail(response.data[0])
    } catch (err) {
      console.log(err);
    }
  }
  const handleChange = (e) => {
    setEmail(e.target.value)
  }
  return (
    <div className="findPage">
      <h2 className="my-5">Input E-mail contact you're looking for</h2>
      <div className="inputCon col-sm-3">
        <input  name="email" type="email" id="inputBox" 
        placeholder="input email" className="form-control" onChange={handleChange} /> 
        <button type="submit" className="bg-primary p-2 findPageSendButton" onClick={handleSubmit}><SendFill /></button>
        </div>
          <div className="col-md-6 mt-3 bg-secondary contact-box">
        {fetchedEmail && (
            <div className="col-md-6 p-3">
              <h3>Contact Found</h3>
              <h5><strong>ID:</strong> {fetchedEmail.id}</h5>
              <h5><strong>Name:</strong> {fetchedEmail.fullname}</h5>
              <h5><strong>Email:</strong> {fetchedEmail.email}</h5>
              <h5><strong>Product:</strong> {fetchedEmail.productname}</h5>
              <h5><strong>Branch:</strong> {fetchedEmail.branch}</h5>
            </div>
          
        )} </div>
      </div>
  )
}
export default Find