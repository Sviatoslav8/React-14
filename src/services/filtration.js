
export const filtrationSort = (param,arr)=>{
    console.log(param)
    let newArr = arr;
    if(param.category != ""){
        newArr=filterCategory(param.category,newArr);
    }
    if(param.price != ""){
        newArr = sortPrice(param.price,newArr);
    }
    if(param.name != ""){
        newArr=sortName(param.name,newArr);
    }
    if(param.to > 0 || param.from > 0){
        newArr = filterFromTo(param.from,param.to,newArr);
    }
    return newArr;
}

const filterCategory = (param,arr)=>{
    const filterArr = arr.filter(p=>p.category === param);
    return filterArr;
}

const sortPrice = (param,arr)=>{
    
        if(param == "growth"){
            const sortArr = [...arr].sort((a,b)=>b.price-a.price);
            return sortArr;
        }
        if(param == "descend"){
            const sortArr = [...arr].sort((a,b)=>a.price-b.price);
            return sortArr;
        }
    
   
}

const sortName = (param,arr)=>{
    
    const newArr = [...arr];

    if (param === "А-Я") {
        return newArr.sort((a, b) =>
            a.name.localeCompare(b.name, 'uk')
        );
    }

    if (param === "Я-А") {
        return newArr.sort((a, b) =>
            b.name.localeCompare(a.name, 'uk')
        );
    }
    
    
}

const filterFromTo = (from,to,arr)=>{
    if(from == 0){
        const filterArr = arr.filter(p=> p.price <= (to));
        return filterArr
    }
    else if(to == 0){
        const filterArr = arr.filter(p=> p.price >= (from));
        return filterArr
    }
    else{
        const filterArr = arr.filter(p=>p.price>=(from) && p.price <= (to));
        return filterArr;
    }
}

