import { useState,useEffect } from "react";

export const useIsAdmin = (currentUser)=>{
    const [isAdmin,setIsAdmin] = useState(null);
    useEffect(()=>{
        if(currentUser == null)
            setIsAdmin(null);
        if(currentUser !== null){
            setIsAdmin(currentUser.isAdmin);
        }
        
    },[currentUser])
    return [isAdmin,setIsAdmin]
} 