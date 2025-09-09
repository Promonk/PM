import React from 'react'

export const ProjectText = () => {

  const keywords = ["components", "useEffect", "useState", "props", "hooks", "local storage"];

  return (
    <section className="max-w-7xl mx-auto py-7 flex flex-col md:flex-row text-left pl-4  border-b-2 border-dashed border-gray-200 dark:border-gray-800" >
      
      <div className="w-full md:w-2/3">
        <h3 className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Taskmate</h3>
          <p className="mb-4 text-gray-700 dark:text-gray-400">
              In this project, I learned how to set up a basic React environment and effectively utilize components, hooks, and state management. Additionally, I gained experience integrating Tailwind CSS to style my application, all through the process of creating a functional to-do list.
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