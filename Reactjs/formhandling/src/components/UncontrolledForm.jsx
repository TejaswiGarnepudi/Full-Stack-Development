import React, { useRef } from 'react'

const UncontrolledForm = () => {
    const inputRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Hello, ${inputRef.current.value}`);
    }
  return (
    <form onSubmit={handleSubmit}>
        <input ref={inputRef} type="text" placeholder='enter value'/>
        <button type='submit'>submit</button>
    </form>
  )
}

export default UncontrolledForm
