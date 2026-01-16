import { Navigate } from "react-router-dom";

export const addCart = (
  product,
  currentUser,
  cart,
  onSetCart,
  onSetProduct
) => {
  if (!currentUser) {
    return alert("Зареєструйтесь або увійдіть в акаунт");
  }

  const item = product[0];
  if (!item || item.stock === 0) return;
  onSetProduct(prev =>
    prev.map(p =>
      p.id === item.id
        ? { ...p, stock: p.stock - 1 }
        : p
    )
  );
  onSetCart(prev => {
    const newCart = prev ? [...prev] : [];
    const userIndex = newCart.findIndex(
      c => c.id === currentUser.id
    );
    if (userIndex === -1) {
      return [
        ...newCart,
        {
          id: currentUser.id,
          products: [
            {
              idProduct: item.id,
              productName: item.name,
              stockCart: 1,
              img: item.img
            }
          ]
        }
      ];
    }

    const userCart = newCart[userIndex];
    const productIndex = userCart.products.findIndex(
      p => p.idProduct === item.id
    );
    if (productIndex !== -1) {
      const updatedProducts = userCart.products.map(p =>
        p.idProduct === item.id
          ? { ...p, stockCart: p.stockCart + 1 }
          : p
      );

      const updatedCart = [...newCart];
      updatedCart[userIndex] = {
        ...userCart,
        products: updatedProducts
      };

      return updatedCart;
    }
    const updatedCart = [...newCart];
    updatedCart[userIndex] = {
      ...userCart,
      products: [
        ...userCart.products,
        {
          idProduct: item.id,
          productName: item.name,
          stockCart: 1,
          img: item.img
        }
      ]
    };

    return updatedCart;
  });
};