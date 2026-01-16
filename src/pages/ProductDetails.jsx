import { Link, useParams } from "react-router-dom"
import "../styles/ProductDetails.css"
import { addCart } from "../services/crudCart";

const ProductDetails = ({products,cart,currentUser,onSetCart,onSetProduct}) => {
    const {id} = useParams();
    const product = products.filter(p=>p.id === id);

    const handleAddProductToCart = ()=>{
      addCart(product,currentUser,cart,onSetCart,onSetProduct,products);
    }
  return (
    <div className="container-details">
      <div className="flex-details">
        <div className="item-details">
            <img src={product[0].img} alt="" className="img-details"/>    
        </div>
        <div className="item-details">
            <h1 className="title-details">{product[0].name}</h1>
            <p className="description-details">{product[0].description}</p>
            <hr className="line-details"/>
            <div className="item-details-info">
                <p className="stock-details">В наявності {product[0].stock}</p>
                <p className="price-text-details">Ціна {product[0].price}<span className="price-details">грн</span></p>
            </div>
            <div className="item-details-info">
              <p className="category-details">Категорія: {product[0].category}</p>
            </div>
            <div className="container-btn-back-details">
              <button className="btn-add-cart" onClick={handleAddProductToCart}>Додати в кошик</button>
              <Link to="/" className="back-link-details">Назад</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
