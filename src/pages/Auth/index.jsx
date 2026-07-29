import { Route, Routes } from 'react-router-dom'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import NoPage from '@/components/Misc/nopage'
import Login from './Login'
import Register from './Register'
import ForgotPassword from './ForgotPassword'

const Auth = () => {
  return (
   <>
  <Header />
   <Routes>
    <Route path='login' element={<Login />}/>
    <Route path='register' element={<Register />}/>
    <Route path='forgot-Password' element={<ForgotPassword />}/>
    <Route path='*' element={<NoPage />}/>
   </Routes>
   <Footer />
   </> 
  )
}

export default Auth