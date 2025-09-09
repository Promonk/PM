import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Loader, SoftwareIcons } from '../components';
import { WorkHistory } from '../components/';
import { Skills } from '../components/general/Skills';
import { BsArrowDownCircle, BsArrowUpCircle } from "react-icons/bs";

export const Home = () => {

  const [historyPos, setHistoryPos] = useState("mt-0");
  const [scrollText, setScrollText] = useState("up");
  const [scrollIcon, setScrollIcon] = useState(<BsArrowDownCircle />);
  const [isLoading, setIsLoading] = useState(true);

  const scroll = () => {
    if(scrollText === "up"){
      setHistoryPos("mt-[-350px]");
      setScrollText("down");
      setScrollIcon(<BsArrowUpCircle />);
    } else{
      setHistoryPos("mt-0");
      setScrollText("up");
      setScrollIcon(<BsArrowDownCircle />); 
    }
  }

  return (
    <main>

      <section className="bg-center bg-no-repeat bg-[url('/public/assets/images/bamboo.jpg')] bg-gray-700 bg-blend-multiply border-b-2 border-gray-800">
          <div className="flex flex-col md:flex-row px-4 mx-auto max-w-screen-xl pt-10 lg:pt-20">

            <div className="flex-1">
              {
                isLoading && 
                  <Loader />
              }
              <div className="flex justify-center md:animate-float infinite">
                <img 
                  src="/assets/images/Cat.png" 
                  alt="" 
                  className="max-h-[250px] md:max-h-[400px] "
                  onLoad={() => setIsLoading(false)}
                  style={{display: isLoading ? "none" : "block"}}
                  />
              </div>
            </div>

            <div className="flex-1 md:text-left ">
              <h1 className="mb-4 flex flex-col text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl">
                <span className="flex-1 mb-2">Craig Mckee</span>
                <span className="flex-1 text-4xl  text-lime-600 ">Front End Developer + Designer</span>
                <p className="text-lg font-normal text-gray-300 ">
                  UI/UX Designer with a passion for designing beautiful and functional use experiences.
                </p>
                <p className="text-lg font-normal text-gray-300">
                  Front End Developer who focuses on writing clean, elegant and efficient code.
                </p>
              </h1>
            </div>

          </div>
      </section>

      <section className="max-w-7xl px-4 mx-auto py-7 flex flex-col md:flex-row" >
        <div className="md:w-2/3">
          <p className="text-left mb-4 text-lg font-normal text-gray-800 dark:text-gray-300">
            Experience
          </p>
          <div className="max-h-[450px] overflow-y-hidden">
            <div className={historyPos}>
              <WorkHistory />
            </div>
          </div>
          <p onClick={scroll} className="animate-bounce text-left ml-1.5 mb-4 text-2xl font-normal text-gray-800 dark:text-gray-300">{scrollIcon}</p>
          
        </div>
        <div className="md:w-1/3">
          <div className="block mb-4 w-full p-2 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <p className="mb-2 text-lg font-normal text-gray-800 dark:text-gray-300">
            Tools And Technologies I Use
            </p>
            <SoftwareIcons />
          </div>
          <div className="block mb-4 w-full p-2 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <p className="mb-2 text-lg font-normal text-gray-800 dark:text-gray-300">
            Skills
            </p>
            <Skills />
          </div>
        </div>
      </section>

    </main>
  )
}