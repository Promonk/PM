import React, { useState } from 'react'
import { Loader } from './Loader';

export const Icon = ({base, icon}: any) => {

  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Loader />}
      <img 
      src={base+icon}
      alt={icon} 
      onLoad={() => setIsLoading(false)}
      style={{display: isLoading ? "none" : "block"}}
      className="h-[60px]"
      />
    </>
  )
}