import React, { useState } from 'react'

const MultiStepForm = () => {
    const [Step, setStep] = useState(1);
    const [Data, setData] = useState({name:'', age:''});
const handleChange = (e) => {
    setData({...Data, [e.target.name]: e.target.value});
};
const next= () => { setStep(Step + 1); }
const prev= () => { setStep(Step - 1); }
const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(Data));
}
  return (
    <div>
      <h2>Step {Step}</h2>
      <form onSubmit={handleSubmit}>
        {Step === 1 && (
          <>
            <input type="text" name="name" placeholder='Enter name' value={Data.name} onChange={handleChange} />
            <button type="button" onClick={next}>Next</button>
          </>
        )}
        {Step === 2 && (
          <>
            <input type="number" name="age" placeholder='Enter age' value={Data.age} onChange={handleChange} />
            <button type="button" onClick={prev}>Previous</button>
            <button type="submit">Submit</button>
          </>
        )}
      </form>
    </div>
  )
}

export default MultiStepForm
