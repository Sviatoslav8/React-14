import { Link,useNavigate } from "react-router-dom"
import "../styles/AddProductModal.css"
import { useState } from "react"
import { validationProduct } from "../utils/validationProduct"


const AddProduct = ({categories,products,onSetProducts,}) => {
    const [productAdd,setProductAdd] = useState({id: null,
    name: "",
    price: "",
    description: "",
    img: "",
    stock: "",
    category: "",
    });
    const [error,setError] = useState("");
    const navigate = useNavigate();
    const handleSubmit = (e)=>{
        e.preventDefault();
        const result = validationProduct(productAdd,products,onSetProducts);
        if(result){ 
            setError(result);
        }else{
            setError("");
            setProductAdd({id: null,
                name: "",
                price: "",
                description: "",
                img: "",
                stock: "",
                category: "",
                });
            navigate("/")
        }
    }
  return (
    <div className="container-add-modal-product">
     <form onSubmit={handleSubmit}>
      <div className="flex-add-modal-product">
        <div className="item-add-product-modal">
            <span>Назва</span>
            <input type="text" value={productAdd.name} onChange={(e)=>setProductAdd({...productAdd,name:e.target.value})} placeholder="Введіть назву продукту" required/>
        </div>
        <div className="item-add-product-modal">
            <span>Ціна</span>
            <input type="number" value={productAdd.price} onChange={(e)=>setProductAdd({...productAdd,price:e.target.value})} placeholder="Введіть ціну продукту" required/>
        </div>
        <div className="item-add-product-modal">
            <span>Опис</span>
            <textarea value={productAdd.description} onChange={(e)=>setProductAdd({...productAdd,description:e.target.value})} placeholder="Введіть опис продукту..." required/>
        </div>
        <div className="item-add-product-modal">
            <span>Зображення</span>
            <input value={productAdd.img} onChange={(e)=>setProductAdd({...productAdd,img:e.target.value})} type="url" placeholder="Введіть посилання на зображення продукту" required/>
        </div>
        <div className="item-add-product-modal-other">
            <div>
                <span>Кількість</span>
                <input value={productAdd.stock} onChange={(e)=>setProductAdd({...productAdd,stock:e.target.value})} type="number" placeholder="Введіть кількість продукту" required/>
            </div>
            <div>
                <span>Категорія</span>
                <select value={productAdd.category} onChange={(e)=>setProductAdd({...productAdd,category:e.target.value})} required>
                    <option value="">Обрати категорію</option>
                    {categories?.map(c=>(
                        <option key={c.id} value={c.categoryName}>{c.categoryName}</option>
                    ))}
                </select>
            </div>
        </div>
        <span className="error-add-modal-product">{error}</span>
        <div className="item-btn-add-modal-product">
            <button type="submit" className="add-btn-modal-product">Додати продукт</button>
            <Link to="/" className="back-add-modal-product">Назад</Link>
        </div>
      </div>
     </form>
    </div>
  )
}

export default AddProduct
