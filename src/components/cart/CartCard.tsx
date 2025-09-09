
import {FormatCurrency} from "../../utilities/FormatCurrency";
// import { useCart } from "../../context/CartContext";
import { useDispatch } from "react-redux";
import {remove} from "../../store/cartSlice";

export const CartCard = ({product}: any) => {
  const dispatch = useDispatch()
  // const { removeFromCart } = useCart();
  const {title, image, description} = product;
  
  const price = FormatCurrency(product.price);

  const handleRemove = () => {
    dispatch(remove(product));
    // removeFromCart(product);
  }

  return (
    <>
        <div className="flex mb-2 md:flex-row flex-col bg-white border border-gray-200 rounded-lg shadow-sm w-full hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
            <img className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg" src={image} alt={title} />
            <div className="flex flex-col md:text-left justify-between p-4 leading-normal w-full">
                <p className="text-1xl font-bold tracking-tight text-gray-900 dark:text-white">{title}</p>
                <p className="mb-4 text-normal text-gray-900 dark:text-white">{description}</p>
            </div>
            <div className="flex flex-col justify-center md:justify-between p-4 leading-normal w-full md:w-[200px]">
                <p className="mb-3 text-1xl font-bold tracking-tight text-gray-900 dark:text-white">{price}</p>
                <button onClick={handleRemove} type="button" className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">
                  Remove
                </button>
            </div>
        </div>
    </>

  )
}
