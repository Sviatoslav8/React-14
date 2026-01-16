import "../styles/ProductCart.css"

const ProductCart = ({productId,products,img,cart,currentUser,name,stock,stockCart,onSetProduct,onSetCart}) => 
  {

  const stockProduct = products.find(p => p.id === productId);
 
    const incrementProduct = () => {
    if (!stockProduct || stockProduct.stock === 0) return;

    onSetProduct(prev =>
      prev.map(p =>
        p.id === productId
          ? { ...p, stock: p.stock - 1 }
          : p
      )
    );

    onSetCart(prev =>
      prev.map(c => {
        if (c.id !== currentUser.id) return c;

        const updatedProducts = c.products.map(p =>
          p.idProduct === productId
            ? { ...p, stockCart: p.stockCart + 1 }
            : p
        );

        return { ...c, products: updatedProducts };
      })
    );
  };

  const decrementProduct = () => {
    if (!stockCart || stockCart <= 1) return;

    onSetProduct(prev =>
      prev.map(p =>
        p.id === productId
          ? { ...p, stock: p.stock + 1 }
          : p
      )
    );

    onSetCart(prev =>
      prev.map(c => {
        if (c.id !== currentUser.id) return c;

        const updatedProducts = c.products.map(p =>
          p.idProduct === productId
            ? { ...p, stockCart: p.stockCart - 1 }
            : p
        );

        return { ...c, products: updatedProducts };
      })
    );
  };


  const handleRemoveProduct = () => {
    if (!currentUser) return;

    const userCart = cart?.find(c => c.id === currentUser.id);
    const productInCart = userCart?.products.find(p => p.idProduct === productId);
    const quantityToReturn = productInCart?.stockCart || 0;

    if (quantityToReturn === 0) return;

    onSetProduct(prevProducts =>
      prevProducts.map(p =>
        p.id === productId
          ? { ...p, stock: p.stock + quantityToReturn }
          : p
      )
    );

    onSetCart(prev =>
      prev.map(c =>
        c.id === currentUser.id
          ? {
              ...c,
              products: c.products.filter(p => p.idProduct !== productId)
            }
          : c
      )
    );
  };


  return (
    <div className="container-product-cart">
      <img src={img} alt="" className="img-product-cart" />
      <h3 className="name-product-cart">{name}</h3>

      {stockProduct && stockProduct.stock > 0 ? (
        <p className="stock-product-cart">В наявності {stockProduct.stock}</p>
      ) : (
        <p className="no-stock-product-cart">Немає в наявності</p>
      )}

      <div className="btn-change-stock">
        <div className="btn-item">
          <button
            className="decrement-btn"
            onClick={decrementProduct}
            disabled={stockCart <= 1}
          >
            -
          </button>

          <p className="stock-product-cart-user">{stockCart}</p>

          <button
            className="increment-btn"
            onClick={incrementProduct}
            disabled={!stockProduct || stockProduct.stock <= 0}
          >
            +
          </button>
        </div>

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PED8EDuL1-CrC0hTbDEoLzeNpDCr7RzCbQ&s"
          className="remove-product-cart"
          alt="Видалити"
          onClick={handleRemoveProduct}
        />
      </div>
    </div>
  );
};

export default ProductCart
