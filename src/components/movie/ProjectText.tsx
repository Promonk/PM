import React from 'react'

export const ProjectText = () => {

  const keywords = ["API integration", "Router", "prop drilling", "Tailwind"];

  return (
    <section className="max-w-7xl mb-4 border-b-2 border-dashed border-gray-200 dark:border-gray-800" >
        <h3 className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Movie Database</h3>
        <p className="mb-4 text-gray-700 dark:text-gray-400">
            In this project, I learned how to create a movie database application using React and Tailwind, which will allow users to view movie details and search for specific titles. I leveraged a movie API, The Movie Database (TMDb), to fetch movie data. The application consists of multiple components, each responsible for displaying different parts of the user interface.  
        </p>
        <p className="mb-4 text-gray-700 dark:text-gray-400">
            This helped to deepen my understanding of front-end development, API integration, and user interface design.
        </p>
        
        <p className="px-2.5 text-gray-700 dark:text-gray-400">Core Concepts:</p>
        <div className="flex flex-row flex-wrap py-1 px-4">
        {keywords?.slice(0, 20).map((k: any) => (
            <div className="py-1 px-2.5 me-2 mb-2 text-xs font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600">
                {k}
            </div>
        ))}
    </div>
    </section>
  )
}