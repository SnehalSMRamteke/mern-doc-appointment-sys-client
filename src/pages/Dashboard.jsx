import React, { useEffect, useState } from 'react'
import { FaSignOutAlt, FaTasks, FaUsers, FaPlus , FaUserMd, FaCalendarAlt } from "react-icons/fa";
import { Link, replace, useNavigate } from "react-router-dom";

import { IoPersonSharp } from 'react-icons/io5';
import { CgUserList } from 'react-icons/cg';
import { PiUserListBold } from 'react-icons/pi';
import { getloggedUser } from '../api/userAPI';
import CreateAppointment from '../components/createAppointment';
import AppointmentList from '../components/AppointmentList';
import ApplyDoctor from '../components/ApplyDoctor';
import Profile from '../components/profile';
import PatientsListforDoc from '../components/PatientsListforDoc';
import UserList from '../components/UserList';
import AppliedForDoc from '../components/AppliedForDoc';
import DoctorList from '../components/DoctorList';



const Dashboard = () => {
  const [user,setUser] = useState()
  const navigate = useNavigate()

 const [activePage, setActivePage] = useState("dashboard");


  function handleLogout(){
    localStorage.removeItem('token')
    navigate('/',replace)
  }

async function fetchUser(){
  const res = await getloggedUser()
  console.log(res.data)
  if(res.data.success){
    setUser(res.data.user)
  }
}
  useEffect(()=>{
    fetchUser()
  },[])

/* ======================
     ROLE BASED CONTENT
  =======================*/
  const renderContent = () => {
    if (!user) return null

    switch (activePage) {
      case "profile":
        return <Profile />

      case "appointments":
        return <AppointmentList />

      case "create-appointment":
        return <CreateAppointment />

      case "doctors":
        return <DoctorList />

      case "users":
        return <UserList />

      case "apply-doctor":
        return <ApplyDoctor />

      case "appointments-doctor":
        return <PatientsListforDoc />
      
      case "applied-doctor":
        return <AppliedForDoc />

      default:
        return <h4>Welcome to Dashboard</h4>
    }
  }

  /* ======================
     ROLE BASED MENU
  =======================*/
  const renderMenu = () => {
    if (!user) return null

    // ADMIN MENU
    if (user.role === "Admin") {
      return (
        <>
          <MenuBtn label="Profile" icon={<IoPersonSharp />} onClick={() => setActivePage("profile")} />
          <MenuBtn label="All Doctors" icon={<FaUserMd />} onClick={() => setActivePage("doctors")} />
          <MenuBtn label="All Users" icon={<FaUsers />} onClick={() => setActivePage("users")} />
          <MenuBtn label="Appointments" icon={<FaCalendarAlt />} onClick={() => setActivePage("appointments")} />
          <MenuBtn label="Create Appointment" icon={<FaPlus />} onClick={() => setActivePage("create-appointment")} />
          <MenuBtn label="Applied for Doctor list" icon={<CgUserList />} onClick={() => setActivePage("applied-doctor")} />
        </>
      )
    }

    // DOCTOR MENU
    if (user.role === "Doctor") {
      return (
        <>
          <MenuBtn label="Profile" icon={<IoPersonSharp />} onClick={() => setActivePage("profile")} />
          <MenuBtn label="Create Appointment" icon={<FaPlus />} onClick={() => setActivePage("create-appointment")} />
          <MenuBtn label="Appointments for Doctor" icon={<PiUserListBold />} onClick={() => setActivePage("appointments-doctor")} />
        </>
      )
    }

    // USER MENU
    return (
      <>
        <MenuBtn label="Profile" icon={<IoPersonSharp />} onClick={() => setActivePage("profile")} />
        <MenuBtn label="Create Appointment" icon={<FaPlus />} onClick={() => setActivePage("create-appointment")} />
        <MenuBtn label="Appointments" icon={<FaCalendarAlt />} onClick={() => setActivePage("appointments")} />
        <MenuBtn label="Apply for Doctor" icon={<FaUserMd />} onClick={() => setActivePage("apply-doctor")} />
      </>
    )
  }



  return (
 <div className="container-fluid">
      <div className="row" style={{ minHeight: "100vh" }}>
        
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2  text-white p-3" style={{backgroundImage: "linear-gradient(to bottom right, #136180 , #7CA6C4 , #B0C2CF) "}} >
          <h5 className="text-center mb-4"><img src={user?.imagePath} alt={user?.name} width={40} height={40} style={{borderRadius:"30px"}} /> {user? user.name : 'user'} </h5>
          {/* [{user.role}] */}

        <ul className="nav flex-column">
            {renderMenu()}

            <hr />

            <li className="nav-item">
              <button className="btn btn-danger w-100 text-start" onClick={handleLogout} style={{backgroundColor:"#D62828"}}>
                <FaSignOutAlt className="me-2" />
                Logout
              </button>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 p-4 bg-light">
          {renderContent()}
        </div>

      </div>
    </div>
  )
}

/* ======================
   REUSABLE MENU BUTTON
======================*/
const MenuBtn = ({ label, icon, onClick }) => (
  <li className="nav-item mb-2">
    <button className="btn btn-dark w-100 text-start" style={{backgroundColor: "#003366"}} onClick={onClick}>
      {icon && <span className="me-2">{icon}</span>}
      {label}
    </button>
  </li>
)



export default Dashboard