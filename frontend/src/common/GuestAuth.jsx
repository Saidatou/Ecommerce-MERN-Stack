import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/Auth'

const GuestAuth = ({children}) => {
    const {user} = useContext(AuthContext)
    // const {isUserLoggedIn} = useContext(AuthContext)
    // if(isUserLoggedIn()){
    if(user){
        return <Navigate to={`/account/profile`} />
    }
  return children 
}

export default GuestAuth