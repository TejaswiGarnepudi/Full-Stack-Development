import React from 'react'

const Skills = ({obj}) => {
  return (
    <div>
      {/* Skills */}
      <h2>This is {obj.name} from Skills, A deeply nested component</h2>
      <h2>and my age is {obj.age}</h2>
      <h3>Details:- Dno: {obj.details.dno} and City: {obj.details.city}</h3>
    </div>
  )
}

export default Skills
