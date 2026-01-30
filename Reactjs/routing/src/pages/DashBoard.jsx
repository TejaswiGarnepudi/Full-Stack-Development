import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
      Dashboard
      <Link to='Profile'>Profile</Link>
      <Link to='Settings'>Settings</Link>
      <Outlet/>
    </div>
  )
}

export default Dashboard