import React, { useState } from 'react';
import { Task } from '../components/';
import { EditTaskModal } from '../components/';
import { Modal } from '../components/';
import type { TaskProp } from '../interfaces';
import { ProjectText } from '../components/taskmate/ProjectText';

export const Taskmate = () => {

  const emptyTask: TaskProp = {
    id: 0,
    class: "font-medium rounded-full text-sm p-2 text-center m-2 ",
    title: "",
    dateTime: (new Date()).toLocaleDateString(),
    description: "",
  };
  
  const [tasks, setTasks] = useState<any>(JSON.parse(localStorage.getItem("tasks") || '[]') || []);
  const [task, setTask] = useState(emptyTask);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const DeleteTask = (t: TaskProp) => {
    const id = t.id;
    const updatedTaskList = tasks.filter((todo:any) => todo.id !== id);
    setTasks(updatedTaskList);
    localStorage.setItem("tasks", JSON.stringify(updatedTaskList));
  }

  const AddTask = () => {
    openModal();
    setTask(emptyTask);
  }

  const EditTask = (t: TaskProp) => {
    t.dateTime = (new Date()).toLocaleDateString();
    setTask(t);
    openModal();
  }

  const SaveTask = () => {
    if(task.id > 0){
      const updatedTasks = tasks.map((t:any) =>
        t.id === task.id ? { ...t, title: task.title, description: task.description, dateTime: task.dateTime } : t
      );
      setTasks(updatedTasks);
    }else{
      task.id = Math.floor(Math.random() * 100);
      const updatedTasks = tasks;
      updatedTasks.push(task);
      setTasks(updatedTasks);
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
    closeModal();
  }

  const handleTitleChange = (e:any) => {
    task.title = e.target.value; 
  }

  const handleDescriptionChange = (e:any) => {
    task.description = e.target.value;
  }
  
  return (
    <>
      <main>
        <ProjectText />
        <section className="max-w-7xl mx-auto py-7" >
        <div className="flex mb-1  ">
          <nav className="w-full">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-2">
              <div className="flex items-center space-x-3 ">
              </div>
              <div className="block w-auto" id="navbar-default">         
                <button onClick={AddTask} type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                  Add Task
                </button>
              </div>
            </div>
          </nav>
        </div>
          <div className="flex flex-row flex-wrap w-full py-6">
              {tasks?.map((t: TaskProp) => (
                <Task key={t.id} task={t} editTask={EditTask} deleteTask={DeleteTask}/>
              ))}
              
          </div>
        </section>
      </main>
      <Modal isOpen={isModalOpen} onClose={closeModal} title={task.title}>
         <EditTaskModal task={task} handleTitleChange={handleTitleChange} handleDescriptionChange={handleDescriptionChange} SaveTask={SaveTask} />
      </Modal>
    </>
  )
}