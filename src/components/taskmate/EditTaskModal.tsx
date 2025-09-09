import React, { useEffect, useState } from 'react'

export const EditTaskModal = ({task, handleTitleChange, handleDescriptionChange, SaveTask}: any) => {
  const baseClass = "font-medium rounded-full text-sm p-1 text-center ";
  const classes = {
    none: baseClass,
    red: baseClass+"bg-red-800",
    blue: baseClass+"bg-blue-800",
    green: baseClass+"bg-green-800",
    yellow: baseClass+"bg-yellow-800",
    purple: baseClass+"bg-purple-800",
  }

  const [currentClass, setCurrentClass] = useState(classes.none);

  const mr = { 
    marginRight: "5px",
    width: "15px",
    height: "15px",
    border: "1px solid rgb(107 114 128)"
  };
  
  const setClass = (e: any) =>{
    task.class = e.target.className;
    setCurrentClass(e.target.className);
  }

  useEffect(()=>{
    setCurrentClass(task.class);
  },[task])

  return (
    <>
        <div className="space-y-4 text-left" >
          <section className="flex flex-col">
            <div className="mb-2">
              <div className={currentClass} style={{width: "100%"}}></div>
              <button type="button" className={classes.none} onClick={setClass} style={mr}></button>
              <button type="button" className={classes.red} onClick={setClass} style={mr}></button>
              <button type="button" className={classes.yellow} onClick={setClass} style={mr}></button>
              <button type="button" className={classes.green} onClick={setClass} style={mr}></button>
              <button type="button" className={classes.blue} onClick={setClass} style={mr}></button>
              <button type="button" className={classes.purple} onClick={setClass} style={mr}></button>
            </div>
            <div className="mb-2">
              <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Title</label>
                <input 
                type="title" 
                name="title" 
                id="title" 
                defaultValue={task.title}
                onChange={handleTitleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" />
            </div>
            <div className="mb-2">
              <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Description</label>
              <textarea 
                id="description" 
                rows={4}
                defaultValue={task.description}
                onChange={handleDescriptionChange}
                className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Task description">
              </textarea>  
            </div>
          </section>
          <button 
          type="submit" 
          onClick={SaveTask}
          className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Save</button>
        </div>
    </>
  )
}