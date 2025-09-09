import {FormatCurrency} from "../../utilities/FormatCurrency";
import { useCart } from "../../context/CartContext";
import { useEffect, useState } from "react";
import { Loader } from "../general/Loader";
import { useDispatch, useSelector } from "react-redux";
import {add, remove} from "../../store/cartSlice";

export const CartItem = ({product}: any) => {
  const dispatch = useDispatch()
  //const { cartList, addToCart, removeFromCart } = useCart();
  // const {cartList} = useCart();
  const {title, image, description} = product;

  const price = FormatCurrency(product.price);

  const products = useSelector((state: any) => state.cartState.cartList);

  const [isAvaliable, setIsAvaliable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleAdd = () => {
    dispatch(add(product));
    // addToCart(product); // context example
  }

  const handleRemove = () => {
    dispatch(remove(product));
    // removeFromCart(product); // context example
  }

  useEffect(() => {
    const productInCart = products.find((item: any) => item.id === product.id);
    if(productInCart){
      setIsAvaliable(false);
    }else{
      setIsAvaliable(true);
    }
  },[product, products])

  return (
    <div className="flex-1 m-4 max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      {isLoading && <Loader />}
      <img 
      className="rounded-t-lg h-[250px] min-w-[350px] w-full" 
      src={image} 
      alt={"Image of "+title} 
      onLoad={() => setIsLoading(false)}
      style={{display: isLoading ? "none" : "block"}}
      />
      <div className="p-5">
        <h5 className="mb-2 text-1xl font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h5>
        <p className="mb-4 text-normal text-gray-900 dark:text-white">
          {description}
        </p>
        <div className="flex flex-col md:flex-row place-items-center">
          <div className="flex-1 text-left ">
            <p className="mb-2 text-1xl font-bold tracking-tight text-gray-900 dark:text-white">
              {price}
            </p>
          </div>
          { isAvaliable ?
              <button onClick={handleAdd} type="button" className="flex-1 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                Add to cart
              </button>
              :
              <button onClick={handleRemove} type="button" className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">
                Remove from cart
              </button>
          }
          
        </div>
      </div>
    </div>

  )
}