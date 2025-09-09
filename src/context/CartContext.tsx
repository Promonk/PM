import { createContext, useContext, useReducer } from "react";
import { cartReducer } from "../reducer/cartReducer";

const initialState = {
  cartList: [],
  total: 0,
  addToCart: (product:any) => {},
  removeFromCart: (product:any) => {},
}

const CartContext = createContext(initialState);

export const CartProvider = ({children}: any) => {

  const [state, dispatch] = useReducer(cartReducer, initialState);

  const updateTotal = (updatedCart: Array<any>) => {
    let total = 0;
    updatedCart.forEach(product => total += product.price);
    return total;
  }

  const addToCart = (product:any) =>{
    const updatedCart = state.cartList.concat(product);
    const updatedTotal = updateTotal(updatedCart);
    dispatch({
      type: "ADD_TO_CART",
      payload: {
        products: updatedCart,
        total: updatedTotal,
      }
    })
  }

  const removeFromCart = (product: any) => {
    const updatedCart = state.cartList.filter((current: any) => current.id !== product.id);
    const updatedTotal = updateTotal(updatedCart);
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: {
        products: updatedCart,
        total: updatedTotal,
      }
    })
  }

  const value = {
    cartList: state.cartList,
    total: state.total,
    addToCart,
    removeFromCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  return context;
}