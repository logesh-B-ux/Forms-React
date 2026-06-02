import React, { useState } from 'react'

function Forms() {

  const[forms,setForms]=useState({
       firstname:"",
       lastname:"",
       email:"",
       contact:"",
       gender:"",
       skills:"",
       resume:"",
       url:"",
       about:""
  });

  const handlechange=(e)=>{
    const{name,value}=e.target;
    setForms({...forms,[name]:value});
  }

  const resetform=()=>{
    setForms({
      firstname:"",
      lastname:"",
      email:"",
      contact:"",
      gender:"",
      skills:"",
      resume:"",
      url:"",
      about:""
    })
  }
  const handlesubmit = ()=>{
    console.log(forms);
    setForms({
      firstname:"",
      lastname:"",
      email:"",
      contact:"",
      gender:"",
      skills:"",
      resume:"",
      url:"",
      about:""
    })
  }

  return (
    <div className='container'>
       <h1>Forms in React</h1>
        <div className='form'>
            <label htmlFor="">First Name</label>
            <input type="text" placeholder='Enter your First Name' name='firstname' value={forms.firstname} onChange={handlechange} required />
            <label htmlFor="">Last Name</label>
            <input type="text" placeholder='Enter your Last Name' name='lastname' value={forms.lastname} onChange={handlechange} required />
            <label htmlFor="">Email</label>
            <input type="email" placeholder='Enter your Email' name='email' value={forms.email} onChange={handlechange} required/>
            <label htmlFor="">Contact</label>
            <input type="text" placeholder='Enter your Mobile Number' name='contact' value={forms.contact} onChange={handlechange} required/>
            <label htmlFor="">Gender</label>
            <div className='radio'>
            <div> <input  type="radio" name='gender' value={forms.gender} onChange={handlechange}/>Male</div>
            <div><input  type="radio" name='gender' value={forms.gender}  onChange={handlechange}/>Female</div>
            <div><input  type="radio" name='gender' value={forms.gender}  onChange={handlechange}/>Others</div>
            </div>

            <label htmlFor="">Skills</label>
            <select name="skills" id="" onChange={handlechange} className='skills' required>
                <option value="java">Java</option>
                <option value="C++">C++</option>
                <option value="python">Python</option>
            </select>
            <label htmlFor="">Upload Resume</label>
            <input type="file" onChange={handlechange} name='resume' value={forms.resume} required/>
            <label htmlFor="">URL</label>
            <input type="text" placeholder='Enter your URL' name='url' value={forms.url} onChange={handlechange} />
            <label htmlFor="">About</label>
            <input type="text" cols="30" rows="10" name='about' value={forms.about} onChange={handlechange}/>
            <button onClick={resetform} className='reset'>Reset</button>
            <button className='submit' onClick={handlesubmit}>Submit</button>
        </div>
    </div>
  )
}

export default Forms