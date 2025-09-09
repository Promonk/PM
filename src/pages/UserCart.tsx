import React, { useEffect, useState } from 'react';
//import { useCart } from '../context/CartContext';
import { useSelector } from 'react-redux';

import { CartCard } from "../components";
import { CartHeader } from '../components';
import {FormatCurrency} from "../utilities/FormatCurrency";
import { ProjectText } from '../components/cart/ProjectText';

export const UserCart = () => {
  //const { total, cartList } = useCart();

  const products = useSelector((state: any) => state.cartState.cartList);
  const total = useSelector((state: any) => state.cartState.total);

  const [formattedTotal, setFormattedTotal] = useState("");

  useEffect(() => {
    setFormattedTotal(FormatCurrency(total));
  },[total, products]);
  
  return (
    <>
      <main>
        <ProjectText />
        <section className="max-w-7xl mx-auto py-7" >
          <CartHeader />
          <div className="border-b-2 mb-2 border-gray-200 dark:border-gray-700">
            <p className="text-1xl font-bold p-2 md:text-right text-gray-900 dark:text-white">
              Cart Total: {formattedTotal}
            </p>
          </div>
          <div className="flex flex-row flex-wrap w-full py-6">
            {products?.length > 0 
              ?
                products.map((product: any) => (
                  <CartCard key={product.id} product={product} />
                ))
              :
                <p className="text-1xl font-bold p-2 md:text-right text-gray-900 dark:text-white">
                  Your cart is empty
                </p>
          }        
          </div>
        </section>
      </main>
    </>
  )
}