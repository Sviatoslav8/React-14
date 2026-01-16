export const add = (value,arr,setArr)=>{
    value.id = crypto.randomUUID();
    setArr([...arr,value]);
}
export const remove = (id,arr,setArr)=>{
    const newArr = arr.filter(c=>c.id !== id);
    setArr(newArr);
}
export const update = (newValue,arr,setArr)=>{
    const newArr = arr.filter(c=>c.id !== newValue.id);
    setArr([...newArr,newValue]);
}