import { useState } from "react";
import Checked from "../../public/Checked.svg"
export default function TaskCard({task}) {
  const [isCompleted, setIsCompleted] = useState(false);
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full flex-start items-start px-6 py-3.5 border-2 border-gray rounded-md gap-4">
      <div>
        <h3 className={`text-base text-[#001747] font-bold pb-2 ${isCompleted && "line-through text-gray-300"}`}>{task.description}</h3>
        <div className="flex justify-start gap-2 md:w-full">
          <span className="flex justify-center items-center border-2 border-gray rounded-4xl px-3 py-1">{task.card}</span>
          <span className="text-sm md:w-40 flex justify-center items-center">Criado em : {task.createdAt}</span>
        </div>
      </div>
      <div className="flex items-center md:justify-end justify-center w-full p-2">
        {
          isCompleted ?
            <img src={Checked} alt="completed task image" />
          :
            <button
              onClick={() => setIsCompleted(true)}
              className="text-base font-medium px-5 py-2 bg-blue text-white rounded-sm">Concluir
            </button>
        }
      </div>
    </div>
  )
}

