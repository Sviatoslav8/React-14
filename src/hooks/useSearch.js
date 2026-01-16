import { useEffect, useState } from "react"

export const useSearch = (query,arr)=>{
    const [filterProducts,setFilterProducts] = useState([]);
    useEffect(()=>{
        if(query !== ""){
            const newArr = arr.filter(p=>p.name.toLowerCase().includes(query.toLowerCase()) );
            setFilterProducts(newArr);
        }
        
    },[query])
    return [filterProducts,setFilterProducts]
}