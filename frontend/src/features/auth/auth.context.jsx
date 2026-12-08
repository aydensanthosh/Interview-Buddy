import {createContext, useCallback, useEffect, useRef, useState} from "react"
import { getMe } from "./services/auth.api"

export const AuthContext =createContext()


export const AuthProvider = ({children })=>{
    const [user, setUserState] = useState(null)
    const [loading, setLoading] = useState(true)
    const authRevision = useRef(0)
    const setUser = useCallback((nextUser) => {
        authRevision.current += 1
        setUserState(nextUser)
    }, [])

    useEffect(() => {
        const requestRevision = authRevision.current
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                if (authRevision.current === requestRevision && data?.user) {
                    setUser(data.user)
                }
            } catch (error) {
                console.error("Failed to restore the user session:", error)
            } finally {
                setLoading(false)
            }
        }

        getAndSetUser()
    }, [setUser])
    return <AuthContext.Provider value={{user,setUser,loading,setLoading}}>
        {children}
    </AuthContext.Provider>


} 