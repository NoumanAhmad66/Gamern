import { useState,useEffect } from "react";
import { BsFillGiftFill } from "react-icons/bs";
import { LuAlarmClock } from "react-icons/lu";
import { Link } from "react-router-dom";
const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    useEffect(() => {
        // Load and sort tasks from localStorage 
        const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    
        // Convert HTML to text content for each task
        const tasksWithText = storedTasks.map(task => ({
          ...task,
          taskDescription: getTextFromHTML(task.taskDescription)
        }));
    
        // Set tasks with text descriptions
        setTasks(tasksWithText);
      }, []);
      const getTextFromHTML = (html) => {
        let tempDiv = document.createElement("div");
        tempDiv.innerHTML = html;
        return tempDiv.textContent || tempDiv.innerText || "";
      };
  return (
    <div className="bg-[#F5F7FB] py-5  md:px-2">
   
      <section className="md:mx-2">
        <div className="container mx-auto md:px-3 px-4 text-center">
        <div className="bg-[#222629]  flex flex-col  py-5  rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
         <h1 className="text-2xl bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% ">FAKE PROOFS WILL LEAD TO IMMEDIATE SUSPENSION OF YOUR ACCOUNT!</h1>
        </div>
        </div>
      </section>
    
      <section className="md:mx-2">
        <div className="container mx-auto md:px-3 px-4 text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 md:gap-12 gap-10 md:py-8">
        {tasks.map((task) => (
        <div
        key={task.id}
                className="bg-[#222629] lg:h-72 h-56 flex flex-col  py-5  rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0"
              >
        
          <h1 className=" capitalize text-2xl bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% border-b-2 border-gray-700 px-4 py-2">{task.taskName}</h1>
          <div className="px-4">
          <p className="text-start">
          {task.taskDescription?.length > 130 ? (
                          <>
                            {task.taskDescription.slice(0, 130)}
                            <span className="text-blue-500 font-black ml-1">
                              .....
                            </span>
                          </>
                        ) : (
                          task.taskDescription
                        )}
          </p>
          <div className="flex items-center justify-between mt-4">
           <div className="flex items-center">
           <BsFillGiftFill className="text-[#2f8f02] text-2xl" />
           <p className="text-slate-500 mb-0 font-normal ml-4">{task.costPerToken} Tokens</p>
           </div>
           <div className="flex items-center">
           <LuAlarmClock className="text-[#2f8f02] text-2xl" />
           <p className="text-slate-500 mb-0 font-normal ml-4">MaxApproval Time: <span className="text-[#2f8f02] font-bold">{task.maxApprovalTime}hours</span></p>
           </div>
          </div>
          
          </div>
          <div className="mt-auto px-4">
          <Link to={`/task-detail/${task.id}`}>
          <button className="main-btn rounded-lg w-full" >View</button>
          </Link>
          </div>
          </div>
          ))}
        </div>
        </div>
      </section>
        
     
       

       
     
    
  </div>
  )
}

export default Tasks