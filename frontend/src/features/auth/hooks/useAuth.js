import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { register,login,logout,getMe } from "../services/auth.api";


//Creation of Hook Layer
export const useAuth = ()=>{
    
    const context = useContext(AuthContext)
    const {user,setUser, loading, setLoading} = context

const handleLogin = async ({email,password})=>{
    setLoading(true);
    let credentialsAccepted = false;
    try{
    const data = await login({email, password});
    if (!data?.user) {
        throw new Error("Login response did not include a user.");
    }
    credentialsAccepted = true;
    const session = await getMe()
    if (!session?.user) {
        throw new Error("Login session could not be restored.");
    }
    setUser(session.user)
    return { success: true }
    }catch(error){
        console.error("Login failed:", error);
        if (credentialsAccepted) {
            return {
                success: false,
                message: "Your credentials were accepted, but the session could not be verified. Check the backend cookie and CORS settings.",
            }
        }
        const responseData = error.response?.data
        const message = typeof responseData === "string"
            ? responseData
            : responseData?.message
        return {
            success: false,
            message: message || "Unable to reach the login service. Please try again.",
        }
    }
    finally{
    setLoading(false)
    }
}


const handleRegister= async ({username,email,password})=>{
    setLoading(true);
    try {
        const data = await register({username,email,password});
        if (!data?.user) {
            throw new Error("Registration response did not include a user.");
        }
        const session = await getMe()
        if (!session?.user) {
            throw new Error("Registration session could not be restored.");
        }
        setUser(session.user);
        return true
    } catch (error) {
        console.error("Registration failed:", error);
        return false
    } finally {
        setLoading(false);
    }
}

const handleLogout = async()=>{
    try {
        await logout();
        setUser(null);
        return true
    } catch (error) {
        console.error("Logout failed:", error);
        return false
    }
}


    return {user,loading,handleLogin,handleLogout,handleRegister}
}