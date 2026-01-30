import React, { useEffect, useState } from 'react'

const ObjectExample = () => {
    const [form,setForm]=useState({
        email:"",
        password :"",
    })
    useEffect(()=>{
        console.log()
    })
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        alert("done")
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name='email'value={form.email} onChange={handleChange} placeholder='enter email' required/>
        <input type="text" name='password' value={form.password} onChange={handleChange} placeholder='enter password' required/>
        <button type='submit' required>submit</button>
        
      </form>
      <h1>{form.email}</h1>
      <h2>{form.password}</h2>
    </div>
  )
}

export default ObjectExample
