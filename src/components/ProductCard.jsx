import "../styles/ProductCard.css"
import { Link,useNavigate } from "react-router-dom"

const ProductCard = ({id,img,name,category,price,stock,isAdmin,onSetIsActiveModalRemoveProduct,onSetProductId}) => {

  const clickRemove = ()=>{
    onSetIsActiveModalRemoveProduct(prev=>!prev);
    onSetProductId(id)
  }
  const navigate = useNavigate();
  const clickUpdate = ()=>{
    onSetProductId(id);
    navigate("/product/update");
  }
  return (
    <div className="container-card">
      <div className="item-position">
        <img src={img} className="img-card" alt="" />
      </div>
      <h3 className="name-card">{name}</h3>
      <div className="item-card">
        <p className="price-card">{price}<span className="hrn-card">грн</span></p>
        <p className="category-card">{category}</p>
      </div>
      <hr className="line-card" />
      <div className="btn-card">
        {stock == 0 ? <p className={`no-stock-card`}>Немає в наявності</p>:
                <p className={`stock-card`}>В наявності</p>}
        {isAdmin == true ? <div className="item-img-admin">
          <img src="https://cdn-icons-png.flaticon.com/512/4226/4226577.png" onClick={clickUpdate} className="update-category" alt="" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PED8EDuL1-CrC0hTbDEoLzeNpDCr7RzCbQ&s" onClick={clickRemove}  className="remove-category" alt="" />
          </div>:<Link className="details-btn-card" to={`/product/${id}`}>Детальніше</Link>}
      </div>
    </div>
  )
}

export default ProductCard
