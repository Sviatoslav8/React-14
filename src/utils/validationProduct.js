import { update } from "../services/crud";

export const validationProduct = (product,products,setProduct)=>{
    
    const namePattern = /^[A-Za-zа-яА-Я]+$/;
    if(!namePattern.test(product.name)) return "Назва тільки з букв"
    if(product.price < 1) return "Ціна не може бути 0 або менше"
    if(product.description.length < 10) return "Мінімальна довжина опису 10 символів"
    if(product.stock < 1) return "Мінімальна кількість товару 1"
    const newProduct = {
    id: crypto.randomUUID(),
    name: product.name,
    price: product.price,
    description: product.description,
    img: product.img,
    stock: product.stock,
    category: product.category,
    }
    setProduct([...products,newProduct]);
}
export const validationUpdateProduct = (product,products,setProduct)=>{
    const foundProduct = products.find(
        p=> p.img === product.img
    )
    if(foundProduct){
        return "Такий продукт вже існує";
    }
    const namePattern = /^[A-Za-zа-яА-Я]+$/;
    if(!namePattern.test(product.name)) return "Назва тільки з букв"
    if(product.price < 1) return "Ціна не може бути 0 або менше"
    if(product.description.length < 10) return "Мінімальна довжина опису 10 символів"
    if(product.stock < 1) return "Мінімальна кількість товару 1"
    const newProduct = {
    id: crypto.randomUUID(),
    name: product.name,
    price: product.price,
    description: product.description,
    img: product.img,
    stock: product.stock,
    category: product.category,
    }
    update(newProduct,products,setProduct);
}