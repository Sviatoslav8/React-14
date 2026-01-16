import { Link,useNavigate } from "react-router-dom"
import "../styles/AddProductModal.css"
import { useState } from "react"
import { validationProduct } from "../utils/validationProduct"
import { update } from "../services/crud"


const UpdateProduct = ({id,categories,products,onSetProducts}) => {
    const productValue = products.filter(p=>p.id === id);
    const [updateProduct,setUpdateProduct] = useState({id:productValue[0].id,
        name:productValue[0].name,
        price:productValue[0].price,
        description:productValue[0].description,
        img: productValue[0].img,
        stock: productValue[0].stock,
        category: productValue[0].category,
        sale: productValue[0].sale
    });
    const [error,setError] = useState("");
    const navigate = useNavigate();
    const handleSubmit = (e)=>{
        e.preventDefault();
        const result = validationProduct(updateProduct,products,onSetProducts);
        if(result){ 
            setError(result);
        }else{
            setError("");
            update(updateProduct,products,onSetProducts);
            navigate("/")
        }
    }
  return (
    <div className="container-add-modal-product">
     <form onSubmit={handleSubmit}>
      <div className="flex-add-modal-product">
        <div className="item-add-product-modal">
            <span>Назва</span>
            <input type="text" value={updateProduct.name} onChange={(e)=>setUpdateProduct({...updateProduct,name:e.target.value})} placeholder="Введіть назву продукту" required/>
        </div>
        <div className="item-add-product-modal">
            <span>Ціна</span>
            <input type="number" value={updateProduct.price} onChange={(e)=>setUpdateProduct({...updateProduct,price:e.target.value})} placeholder="Введіть ціну продукту" required/>
        </div>
        <div className="item-add-product-modal">
            <span>Опис</span>
            <textarea value={updateProduct.description} onChange={(e)=>setUpdateProduct({...updateProduct,description:e.target.value})} placeholder="Введіть опис продукту..." required/>
        </div>
        <div className="item-add-product-modal">
            <span>Знижка</span>
            <input value={updateProduct.sale} onChange={(e)=>setUpdateProduct({...updateProduct,sale:e.target.value})} type="number" placeholder="Введіть знижку продукту"/>
        </div>
        <div className="item-add-product-modal">
            <span>Зображення</span>
            <input value={updateProduct.img} onChange={(e)=>setUpdateProduct({...updateProduct,img:e.target.value})} type="url" placeholder="Введіть посилання на зображення продукту" required/>
        </div>
        <div className="item-add-product-modal-other">
            <div>
                <span>Кількість</span>
                <input value={updateProduct.stock} onChange={(e)=>setUpdateProduct({...updateProduct,stock:e.target.value})} type="number" placeholder="Введіть кількість продукту" required/>
            </div>
            <div>
                <span>Категорія</span>
                <select value={updateProduct.category} onChange={(e)=>setUpdateProduct({...updateProduct,category:e.target.value})} required>
                    <option value="">Обрати категорію</option>
                    {categories?.map(c=>(
                        <option key={c.id} value={c.categoryName}>{c.categoryName}</option>
                    ))}
                </select>
            </div>
        </div>
        <span className="error-add-modal-product">{error}</span>
        <div className="item-btn-add-modal-product">
            <button type="submit" className="add-btn-modal-product">Оновити продукт</button>
            <Link to="/" className="back-add-modal-product">Назад</Link>
        </div>
      </div>
     </form>
    </div>
  )
}

export default UpdateProduct
