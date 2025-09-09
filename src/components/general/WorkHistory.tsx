import React from 'react'
import { HistoryElement } from './HistoryElement'

export const WorkHistory = () => {

    const history = [
        {title: "PetPlace - Front-End Developer", date: "July 2012 - Present", text: "Develop and maintain user-facing features", badge: "Currrent"},
        {title: "Fusenet - Graphic Designer and Web Developer", date: "Sept 2008 - Apr 2011", text: "Marketing material design", badge: false},
        {title: "Simply Audiobooks  - Graphic Designer and Web Developer", date: "Aug 2007 - Sept 2008", text: "Marketing material design", badge: false},
        {title: "Jatheon Technologies - Graphic Designer and Web Developer", date: "Jan 2006 - Aug 2007", text: "Marketing material design", badge: false},
        {title: "March Entertainment - Motion Designer", date: "Jan 2004 - Jan 2007", text: "Flash site and games design and development", badge: false},
        {title: "Tele-Productions Mobile - Graphic Designer", date: "2003 - 2004", text: "Marketing material design", badge: false},
        {title: "EM1 - Graphic Designer", date: "1999 - 2002", text: "Graphic design agency work", badge: false},
    ]

  return (
    
    <ol className="mx-4 relative border-s border-gray-200 dark:border-gray-700 text-left">   
        {history.map((historyItem) => (<HistoryElement item={historyItem} />))}
    </ol>


  )
}