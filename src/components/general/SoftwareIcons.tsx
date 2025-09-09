import React from 'react';
import { Icon } from './Icon';

const base = "/assets/images/icons/";

const icons = [
    "html5.png",
    "css3.png",
    "react.png",
    "sass.png",
    "tailwind.png",
    "npm.png",
    "photoshop.png",
    "javascript.png",
    "typescript.png",
    "git.png",
]

export const SoftwareIcons = () => {
  return (
    <>
        <ul className="list-none flex flex-wrap items-center justify-center w-full ">
            {icons.map((icon: any) => (
                <li className="m-2">
                    <Icon base={base} icon={icon} />
                </li>
            )) }    
        </ul>
      </>
  )
}