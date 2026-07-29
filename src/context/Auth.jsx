import { createContext, useContext, useEffect, useState } from 'react'

const Auth = createContext()

const initialState = {
  isAuth: false,
  user: {}
}

const AuthContext = ({ children }) => {

  const [state, setState] = useState(initialState)

  const [isAppLoading, setIsAppLoading] = useState(true)

  const readprofile = () =>{
    const user = {uid: "123", email: "muhumair0310@gmail.com", name: "Muhammad Umair Sabir"}
    setState({isAuth:true, user})
   setTimeout(() => {
     setIsAppLoading(false)
   }, 1000);
  }
 useEffect(() => { readprofile() }, [])

 const handleLogout = ()=>{
    setState(initialState)
 }
  return (
    <Auth.Provider value={{ ...state, isAppLoading, handleLogout }}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext

export const useAuth = () => useContext(Auth)