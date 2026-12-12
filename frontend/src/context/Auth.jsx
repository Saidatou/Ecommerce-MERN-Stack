import { createContext, useState } from "react";
import { userToken } from "../common/config";


export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    //call the user token define the config file
    const token = userToken()
    // user state with token
    const [user, setUser] = useState(token)

    const login = (user) => {
        setUser(user)
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("xecomm-user-info")
    }

    const isUserLoggedIn = () => {
        return user ? true : false
    }

    return(
        <AuthContext.Provider value={{ user, login, isUserLoggedIn,logout }}>
            {children}
        </AuthContext.Provider>
    )
}