// import React from 'react'
// import Navbar from './components/Navbar'
// import Home from './components/Home'
// import About from './components/About'
// import Skills from './components/Skills'

// const App = () => {
//   const obj= {
//     name: "Teju",
//     age: 19,
//     details:{
//       dno: 4062006,
//       city: "Guntur"
//     }
//   }
//   return (
//     <div>
//       <Navbar obj = {obj}/>
//       {/* <Navbar name="Teju"/> */}
//       {/* <Home />
//       <About />
//       <Skills /> */}

//     </div>
//   )
// }

// export default App

import React from 'react'
import Text from './components/Text'
import Counter from './components/Counter'
import Toggle from './components/Toggle'
import ArrayExample from './components/ArrayExample'
import ObjectExample from './components/ObjectExample'
import DependenciesExample from './components/DependenciesExample'
import UseRefExample from './components/UseRefExample'

const App = () => {
  return (
    <div>
      {/* <Toggle/> */}
      {/* App */}
      {/* <Counter />
      <Text /> */}
      {/* <ArrayExample/> */}
      {/* <ObjectExample/> */}
      {/* <DependenciesExample/> */}
      <UseRefExample/>
    </div>
  )
}

export default App
