import React from 'react'

export const ProjectText = () => {

  const keywords = ["context", "reducer", "action", "useContext", "useReducer", "dispatch", "Redux", "store", "slice"];

  return (
    <section className="max-w-7xl mx-auto py-7 flex flex-col md:flex-row text-left pl-4 border-b-2 border-dashed border-gray-200 dark:border-gray-800" >

      <div className="w-full md:w-2/3">
      <h3 className="self-center mb-4 text-2xl font-semibold whitespace-nowrap dark:text-white">Shopping Cart</h3>
        <h3 className="self-center font-semibold whitespace-nowrap dark:text-white">Version 1 - <span className="text-1xl">Context and Reducer</span></h3>
          <p className="mb-4 text-gray-700 dark:text-gray-400">
              In this project, I learned how to implement global state management to effectively control the cart contents and calculate the total cost using context and reducer.
          </p>
          <h3 className="self-center font-semibold whitespace-nowrap dark:text-white">Version 2 - <span className="text-1xl">Redux</span></h3>
          <p className="mb-4 text-gray-700 dark:text-gray-400">
              Building on the previous project, I replaced the global state management with Redux.
          </p>
      </div>
        
      <div className="w-full md:w-1/3">
        <p className="px-2.5 text-gray-700 dark:text-gray-400">Core Concepts:</p>
        <div className="flex flex-row flex-wrap py-1 px-4">
          {keywords?.slice(0, 20).map((k: any) => (
            <div className="flex-none py-1 px-2.5 me-2 mb-2 text-xs font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600">
                {k}
            </div>
        ))}
        </div>
        
      </div>
    </section>
  )
}