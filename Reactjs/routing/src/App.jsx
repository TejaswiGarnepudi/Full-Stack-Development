import React from 'react'
import NavScrollExample from './components/Navbar'
import Footer from './components/Footer'

import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Project from './pages/Project';
import Home from './pages/Home';
import About from './pages/About';
import UserProfile from './pages/UserProfile';
import Dashboard from './pages/DashBoard';
const App = () => {
  return (
    <div>
      <Router>
        <NavScrollExample/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/project' element={<Project/>} />
          {/* <Route path='/user/:userId' element={<UserProfile/>}/> */}
          <Route path='/login' element={<Login/>}/>

           <Route path='/dashboard' element={<Dashboard/>}>
          <Route path='profile' element={<Profile/>}/>
          <Route path='Settings' element={<Settings/>}/>
          </Route>
          <Route path='/admin' element={
            <ProtectedRoute>
              <AdminDashboard/>
            </ProtectedRoute>
          }/>
          <Route path='*' element={<PagenotFound/>}/>

        </Routes>
        <Footer/>
      </Router>
    
    
    </div>
  )
}

export default App
