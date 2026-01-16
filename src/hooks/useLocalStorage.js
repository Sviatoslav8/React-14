import { useState,useEffect } from "react"

function useLocalStorage (key,initialValue){
    const [value,setValue] = useState(()=>{
        const saved = localStorage.getItem(key);
        if(saved === null || saved === "undefined") return initialValue;
        return JSON.parse(saved);
    });

    useEffect(()=>{
        try {
            localStorage.setItem(key,JSON.stringify(value));
        } catch (error) {
            console.warn("Error during saving to localStorage",error);
        }
    },[key,value])
    return [value,setValue]
}

export default useLocalStorage;
