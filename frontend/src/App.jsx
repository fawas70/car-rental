
import { Route, Routes } from 'react-router-dom'
import './App.css'


import Header from './users/components/Header'
import Home from './users/pages/Home'
import CarList from './users/pages/CarList'
import CarDetails from './users/pages/CarDetails'
import Booking from './users/pages/Booking'
import PageNotFound from './pages/PageNotFound'
import Preloader from './components/Preloader'
import { useEffect, useState } from 'react'
import Contact from './users/pages/Contact'
import Auth from './pages/Auth'
import UserAccount from './users/pages/UserAccount'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminCars from './admin/pages/AdminCars'
import AdminCarForm from './admin/pages/AdminCarForm'
import AdminCustomerList from './admin/pages/AdmincustomerList'
import AdminCustomerForm from './admin/pages/AdminCustomerForm'
import AdminSettings from './admin/pages/AdminPaymentHistory'
import AdminPaymentHistory from './admin/pages/AdminPaymentHistory'
import AdminBookingsList from './admin/pages/AdminBookList'


  function App() {

 const [isHomeLoading,SetIsHomeLoading]=useState(true)

 useEffect(()=>{
  setTimeout(()=>{
    SetIsHomeLoading(false)
  },4000)
 },[])
  

  return (
    <>
      <Routes>
        <Route path='/' element={isHomeLoading ? <Preloader/> :<Home/>}></Route>
        <Route path='/carlist' element={<CarList/>}></Route>
        <Route path='/cardetails/:id' element={<CarDetails/>}></Route>
        <Route path='/booking/:id' element={<Booking/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/login' element={<Auth/>}></Route>
        <Route path='register' element={<Auth register/>}></Route>
        <Route path='/user-account' element={<UserAccount/>}></Route>
        <Route path='/admin-dashboard' element={<AdminDashboard/>}></Route>
        <Route path='/admin-cars' element={<AdminCars/>}></Route>
        <Route path="/admin-cars/add" element={<AdminCarForm />} />
        <Route path="/admin-cars/edit/:id" element={<AdminCarForm isEdit={true} />} /> 
         <Route path='/admin-customers' element={<AdminCustomerList/>}></Route>
         <Route path="/admin-customers/new" element={<AdminCustomerForm />} />
         <Route path="/admin-customers/edit/:id" element={<AdminCustomerForm />} />
                 <Route path='/admin-payment' element={<AdminPaymentHistory/>}></Route>
                 <Route path="/admin-bookings" element={<AdminBookingsList />} />



               



        <Route path='/*' element={<PageNotFound/>}></Route>




      </Routes>
    </>
  )
}

export default App
