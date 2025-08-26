import '../app.css'

import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Home() {
  const navigate = useNavigate()
  const [contact, setContact] = useState({
    serialno: "",
    fullname: "",
    email: "",
    productname: "",
    branch: "",
  })

  const handleChange = (e) => {
    setContact((contacts) => ({...contacts, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(contact);
    try {
      await axios.post("http://localhost:8800/contact", contact)
      window.location.reload();
      navigate("/")
      console.log(contact)
    } catch (err) {
      console.log(err)
    }
  }
  return (
    <>
    <div className="home">
      <div className= 'secondContainer'>
        <div className="firsttext">
             <h1 className='bigtext'>Contact Form</h1>
      <h1>Please fill these forms to inform us of your opinion</h1>
        </div>
      
      <div className="questionContainer row">
        <form action="" className="formContainer">
          
          <label htmlFor="eyedil"><h2> Your Serial No: </h2></label> 
          <div className='col-sm-10'>
             <input type="number"
          placeholder='Serial Number'
          name='serialno'
          id='eyedil'
          className='form-control'
          onChange={handleChange} />
          </div>

          <label htmlFor="fullname"><h2> Your Fullname: </h2></label> 
          <div className='col-sm-10'>
             <input type="text"
          placeholder='Fullname'
          name='fullname'
          id='fullname'
          className='form-control'
          onChange={handleChange} />
          </div>
         
          <label htmlFor="email"><h2> Your Email: </h2></label> 
          <div className="col-sm-10"><input type="email"
          placeholder='Email..?'
          name='email'
          id='email'
          className='form-control'
          onChange={handleChange} /></div>
          
          <label htmlFor="fullname"><h2> Product Name: </h2></label> 
          <div className="col-sm-10"> <input type="text"
          placeholder='Product Name'
          name='productname'
          id='productname'
          className='form-control'
          onChange={handleChange} /></div>
         
          <label htmlFor="productrating"><h2> Branch: </h2></label> 
          <div className="col-sm-10"> <input type="text"
          placeholder='Branch'
          name='branch'
          id='branch'
          className='form-control' 
          onChange={handleChange}/></div>
          
         
{/*          
          <label htmlFor="fullname"><h2> Suggestion: </h2></label> 
          <div className="col-sm-10"> <input type="text"
          placeholder='Suggestion'
          name='suggestion'
          id='suggestion'
          className='form-control'
           /></div> */}
         
          <div className='buttonCon'><button type="submit" 
          className='submitButton'
          onClick={handleSubmit}>Submit</button></div>
          
        </form>
      </div>
      </div>
     

      </div>
    </>
  )
}

export default Home
