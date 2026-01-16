import ProductCart from "../components/ProductCart"
import "../styles/Cart.css"
import NotProductsCart from "./NotProductsCart"

const Cart = ({product,currentUser,onSetProducts,onSetCart,products,cart}) => {
    if(currentUser == null) return <NotProductsCart/>;
    
    
    const renderProduct = product.find(p=>p.id === currentUser.id);
    const calculateTotalPrice = () => {
    if (!renderProduct) return 0;

    return renderProduct.products.reduce((sum, p) => {
      const productInStore = products.find(prod => prod.id === p.idProduct);
      if (!productInStore) return sum;
      return sum + productInStore.price * p.stockCart;
    }, 0);
  };
    
    if(renderProduct == null) return <NotProductsCart/>;
  return (
    <div className="container-cart">
      <div className="flex-cart">
        <div>
          <h2 className="title-cart">Мій кошик</h2>
        </div>
        <p className="sum-price-cart">Загальна сума: {calculateTotalPrice()}грн</p>
        <div className="item-product-cart">
           {renderProduct.products.map(p=>(
            <ProductCart key={p.idProduct} currentUser={currentUser} cart={cart} products={products} onSetCart={onSetCart} onSetProduct={onSetProducts} productId={p.idProduct} name={p.productName} stock={p.stock} stockCart={p.stockCart} img={p.img}/>
          ))} 
        </div>
        <div className="container-btn-order">
          <button className="btn-order-cart">Зробити замовлення</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
