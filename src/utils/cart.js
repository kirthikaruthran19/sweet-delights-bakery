export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

export const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));

  window.dispatchEvent(new Event("storage"));
};

export const addToCart = (product) => {
  const cart = getCart();

  const existingItem = cart.find(
    (item) => item.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  saveCart(cart);
};

export const updateCartQuantity = (
  id,
  change
) => {
  const cart = getCart();

  const updatedCart = cart.map(
    (item) =>
      item.id === id
        ? {
            ...item,
            quantity: Math.max(
              1,
              item.quantity + change
            ),
          }
        : item
  );

  saveCart(updatedCart);
};

export const removeFromCart = (id) => {
  const updatedCart = getCart().filter(
    (item) => item.id !== id
  );

  saveCart(updatedCart);
};

export const clearCart = () => {
  localStorage.removeItem("cart");

  window.dispatchEvent(new Event("storage"));
};