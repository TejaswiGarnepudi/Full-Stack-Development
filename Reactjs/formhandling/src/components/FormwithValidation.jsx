import React, { useState } from 'react'

const FormwithValidation = () => {
    const [email, setEmail]=useState('');
    const [error, setError]=useState('');
    const validateEmail=(e)=>{
        if(!email.includes('@')){
            setError('Invalid email address');
            return false;
        }setError('');
        return true;
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(validateEmail()){
            alert('Form submitted successfully');
        }
    }

  return (
      <form onSubmit={handleSubmit}>
        <input type="text" value={email} 
        onChange={(e)=>setEmail(e.target.value)} 
        placeholder='enter email' />
        {error && <p style={{color:'red'}}>{error}</p>}
        <button type="submit">Submit</button>
        </form>

  )
}

export default FormwithValidation
