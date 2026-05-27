import { createContext, useEffect, useState } from "react"


export const AuthContext = createContext()

export default function AuthProvider({children}){
    const [isAuth , setIsAuth] = useState(false)

    useEffect(()=>{
        const checkAuth = async ()=>{
            const res = await fetch("http://localhost:3000/api/auth/status");
            if(res.status === 200){
                setIsAuth(true)                    
            }            
        }
        checkAuth()
    },[])

    return (
        <AuthContext.Provider value={{isAuth , setIsAuth}}>
            {children}
        </AuthContext.Provider>                
    )
}