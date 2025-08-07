import React, { useState } from 'react'
import './Form.css'

const Form = () => {
  const [datavalue, setDataValue] = useState({
    firstname: '',
    lastname: '',
    email: '',
    contact: '',
    gender: '',
    subject: '',
    resume: '',
    url: '',
    about: ''
  });

  const changeHandle = (e) => {
    const { name, type, value, files } = e.target;
    if (type === "file") {
      setDataValue({ ...datavalue, [name]: files[0].name });
    } else {
      setDataValue({ ...datavalue, [name]: value });
    }
  };

  const submitHandle = (e) => {
    e.preventDefault();
    console.log(datavalue);
  };

  const resetHandle = () => {
    setDataValue({
      firstname: '',
      lastname: '',
      email: '',
      contact: '',
      gender: '',
      subject: '',
      resume: '',
      url: '',
      about: ''
    });
  };

  return (
    <div className='fromContainer'>
      <h1>Form in React.js</h1>
      <form onSubmit={submitHandle}>
        <label htmlFor="firstname">First Name*</label>
        <input type="text" placeholder="Enter First Name" name="firstname" value={datavalue.firstname} required onChange={changeHandle} />

        <label htmlFor="lastname">Last Name*</label>
        <input type="text" placeholder="Enter Last Name" name="lastname" value={datavalue.lastname} required onChange={changeHandle} />

        <label htmlFor="email">Email*</label>
        <input type="email" placeholder="Enter Email" name="email" value={datavalue.email} required onChange={changeHandle} />

        <label htmlFor="contact">Contact*</label>
        <input type="text" placeholder="Enter Phone Number" name="contact" value={datavalue.contact} required onChange={changeHandle} />

        <label>Gender</label>
        <div className="gender-options">
          <label><input type="radio" name="gender" value="male" checked={datavalue.gender === "male"} onChange={changeHandle} /> Male</label>
          <label><input type="radio" name="gender" value="female" checked={datavalue.gender === "female"} onChange={changeHandle} /> Female</label>
          <label><input type="radio" name="gender" value="other" checked={datavalue.gender === "other"} onChange={changeHandle} /> Other</label>
        </div>

        <label htmlFor="subject">Subject</label>
        <select name="subject" value={datavalue.subject} onChange={changeHandle}>
          <option value="">Select Subject</option>
          <option value="math">Math</option>
          <option value="physic">Physic</option>
          <option value="english">English</option>
        </select>

        <label htmlFor="resume">Resume</label>
        <input type="file" name="resume" onChange={changeHandle} />

        <label htmlFor="url">Image URL</label>
        <input type="text" placeholder="Enter Image URL" name="url" value={datavalue.url} onChange={changeHandle} />

        <label htmlFor="about">About</label>
        <textarea name="about" cols="30" rows="5" value={datavalue.about} placeholder="Enter Description" onChange={changeHandle}></textarea>

        <div className="form-buttons">
          <button type="button" onClick={resetHandle}>Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  )
}

export default Form;
