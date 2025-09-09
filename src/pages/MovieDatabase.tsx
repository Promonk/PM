import React, { useState } from 'react';
import { BsGithub } from 'react-icons/bs';
import { ProjectText } from '../components/movie/ProjectText';
import { Loader } from '../components';

export const MovieDatabase = () => {

    const navigateToMDB = () => {
         window.open("https://movie-db-blond-nine.vercel.app/", "_blank", "noopener,noreferrer");
    }

    const navigateToGitHub = () => {
         window.open("https://github.com/Promonk/movieDB", "_blank", "noopener,noreferrer");
    }

  const [isLoading, setIsLoading] = useState(true);

  return (
    <main>
      <section className="max-w-7xl mx-auto py-7 text-left flex flex-col md:flex-row" >
        <div className="w-full md:w-1/3 mb-2">
            {
            isLoading && 
              <Loader />
            }
            <div className="object-cover w-full rounded h-full border border-gray-800 ">
              <img 
                src="/assets/images/projects/MovieDB.png" 
                alt=""
                onLoad={() => setIsLoading(false)}
                style={{display: isLoading ? "none" : "block"}}
                />
            </div>
        </div>
        <div className="w-full md:w-2/3 px-4">
          <ProjectText />
          <button onClick={navigateToGitHub} type="button" className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">
            <BsGithub className="inline" /> View GitHub project
          </button>
          <button onClick={navigateToMDB} type="button" className="py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">
            View Project
          </button>
        </div>
        
      </section>
    </main>
  )
}
