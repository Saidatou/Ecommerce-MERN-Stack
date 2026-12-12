import { createContext, useState } from "react";
import { adminToken } from "../common/config";


export const AdminAuthContext = createContext()

export const AdminAuthProvider = ({children}) => {
    //call the admin token define the config file
    const token = adminToken()
    // admin state with token
    const [admin, setAdmin] = useState(token)

    const login = (admin) => {
        setAdmin(admin)
    }

    const logout = () => {
        setAdmin(null)
        localStorage.removeItem("xecomm-admin-info")
    }

    const isAdminLoggedIn = () => {
        return admin ? true : false
    }

    return(
        <AdminAuthContext.Provider value={{ admin, login, isAdminLoggedIn,logout }}>
            {children}
        </AdminAuthContext.Provider>
    )
}