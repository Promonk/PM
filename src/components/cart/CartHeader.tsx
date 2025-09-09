import React, { useEffect, useState } from 'react';
import { BsCartFill } from "react-icons/bs";
import { useNavigate, useLocation } from 'react-router-dom';
//import { useCart } from "../../context/CartContext";
import { useSelector } from 'react-redux';

export const CartHeader = () => {

  const location = useLocation();
  const showButton = location.pathname === "/shopping_cart/userCart" ? true : false; 

  //const {cartList} = useCart();

  const products = useSelector((state: any) => state.cartState.cartList);
  
  const navigate = useNavigate();
  const [itemsInCart, setItemsInCart] = useState(0);

  useEffect(() => {
    setItemsInCart(products.length);
  },[products])

  const navigateToCart = () =>{
    return navigate(`/shopping_cart/userCart`);
  }

  const navigateToCartHome = () =>{
    return navigate(`/shopping_cart`);
  }

  return (
    <div className="flex mb-1">
      <nav className="w-full">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-2">
          <div onClick={navigateToCartHome} className="flex items-center space-x-3 cursor-pointer">
              <span className="self-center text-1xl font-semibold whitespace-nowrap dark:text-white">Shopping Cart</span>
          </div>
          <div className="block w-auto" id="navbar-default">
            {showButton &&
              <button type="button" onClick={navigateToCartHome} className="relative mr-2 inline-flex items-center p-3 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                Shop for more 
              </button>
            }
            <button type="button" onClick={navigateToCart} className="relative inline-flex items-center p-3 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              Cart: 
              <BsCartFill className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white" />
              <span className="sr-only">cart</span>
                <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-800">
                  {itemsInCart}
                </div>
            </button>

          </div>
        </div>
      </nav>
    </div>
  )
}