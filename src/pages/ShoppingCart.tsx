import React, { useEffect, useState } from 'react';

import { CartItem } from '../components';
import { CartHeader } from "../components";
import { products } from '../components/cart/CartContents';
import {ProjectText} from "../components/cart/ProjectText";

export const ShoppingCart = () => {

  return (
    <>
      <main>
        <ProjectText />
        <section className="max-w-7xl mx-auto py-7" >
          <CartHeader />
          <div className="flex flex-row flex-wrap w-full py-6">
            { products.map((product:any) => (
              <CartItem key={product.id} product={product} />
            )) }        
          </div>
        </section>
      </main>
    </>
  )
}