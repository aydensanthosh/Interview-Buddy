import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { register,login,logout } from "../services/auth.api";


//Creation of Hook Layer
export const useAuth = ()=>{
    
    const context = useContext(AuthContext)
    const {user,setUser, loading, setLoading} = context

const handleLogin = async ({email,password})=>{
    setLoading(true);
    try{
    const data = await login({email, password});
    if (!data?.user) {
        throw new Error("Login response did not include a user.");
    }
    setUser(data.user)
    return true
    }catch(error){
        console.error("Login failed:", error);
        return false
    }
    finally{
    setLoading(false)
    }
}


const handleRegister= async ({username,email,password})=>{
    setLoading(true);
    try {
        const data = await register({username,email,password});
        setUser(data.user);
    } catch (error) {
        console.error("Registration failed:", error);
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