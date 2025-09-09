import React from 'react';

import { BsFillTrashFill } from "react-icons/bs";
import { BsPencilSquare } from "react-icons/bs";
import { ExpandableText } from "./ExpandableText";

export const Task = ({task, deleteTask, editTask }: any) => {

    return (
        <div className="block w-full md:w-1/3 p-2">
            <div className="flex flex-row text-left overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm  dark:bg-gray-800 dark:border-gray-700 ">
                <div className={task.class}></div>
                <div className="py-2 px-4 w-full">
                <div className="flex flex-row w-full border-b-2 mb-2 border-gray-200 dark:border-gray-700">
                    <h5 className="mb-2 flex-1 text-1xl font-bold tracking-tight text-gray-900 dark:text-white">{task.title}</h5>
                    <div className="flex flex-row">
                        <div onClick={() => {editTask(task)}} className="cursor-pointer font-normal text-gray-700 dark:text-gray-400 mx-1">
                            <BsPencilSquare  />
                        </div>
                        <div onClick={() => {deleteTask(task)}} className="cursor-pointer font-normal text-gray-700 dark:text-gray-400 mx-1">
                            <BsFillTrashFill />
                        </div>
                    </div>
                </div>
                <ExpandableText text={task.description} maxLength={45} />
                <p className="font-light text-xs text-gray-700 dark:text-gray-400">{task.dateTime}</p>
                </div>
            </div>
        </div>
    )
}
