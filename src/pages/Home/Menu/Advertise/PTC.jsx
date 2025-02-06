import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TbWorld } from "react-icons/tb";
import { FaMessage } from "react-icons/fa6";
import { IoEye } from "react-icons/io5";
import { FaPlay, FaPause, FaEdit, FaLink } from "react-icons/fa";

const PTC = () => {
  const [formData, setFormData] = useState({
    id: Date.now(),
    name: "",
    description: "",
    url: "",
    views: "",
    type: "",
    duration: "",
  })
  
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(null);

  
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedTasks;

  if (isEditing !== null) {
    updatedTasks = tasks.map((task) =>
      task.id === isEditing ? { ...formData, id: isEditing } : task
    );
  } else {
    updatedTasks = [...tasks, { ...formData, id: Date.now() }];
  }

  setTasks(updatedTasks);
  localStorage.setItem("task", JSON.stringify(updatedTasks));
  setIsEditing(null);
  resetForm();
};
    
  // Load tasks from localStorage when the component mounts
    useEffect(() => {
      const storedTasks = JSON.parse(localStorage.getItem("task")) || [];
      setTasks(storedTasks);
    }, []);

    const resetForm = () => {
      setFormData({
        name: "",
        description: "",
        url: "",
        views: "",
        type: "",
        duration: "",
      });
    };

    const handleEdit = (task) => {
      setFormData({
        id: task.id,
        name: task.name,
        description: task.description,
        url: task.url,
        views: task.views,
        type: task.type,
        duration: task.duration,
      });
      setIsEditing(task.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    
    const toggleTaskStatus = (taskId) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, isRunning: !task.isRunning || false } : task
        )
      );
    };
    const handleDelete = (taskId) => {
      const updatedTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(updatedTasks);
      localStorage.setItem("task", JSON.stringify(updatedTasks));
    };
    

  return (
    <>
      <div className="bg-[#F5F7FB] py-5  md:px-2">
        <div className="container mx-auto md:px-3 px-4 ">
          <div className="bg-[#222629] p-6 rounded-lg shadow-lg mt-10">
            <h2 className="text-[#32e30e] text-3xl mb-3 text-center">
            {isEditing ? "Edit Task" : "Create a Campaign"}
              
            </h2>

            {/* Balance & Deposit Button */}
            <div className="flex justify-between mb-4">
              <span className="main-btn text-white px-3 py-1 rounded-md">
                Balance: 0 $
              </span>
              <Link
                to="/user/deposit"
                className="main-btn px-3 py-1 rounded-md text-white"
              >
                Deposit Now
              </Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="text-white block mb-1">Name</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                    <TbWorld className="text-2xl text-[#32e30e] " />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-white block mb-1">Description</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                    <FaMessage className="text-2xl text-[#32e30e] " />
                  </span>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                    required
                  ></textarea>
                </div>
              </div>

              {/* URL */}
              <div>
                <label className="text-white block mb-1">URL</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                    <FaLink className="text-2xl text-[#32e30e] " />
                  </span>
                  <input
                    type="url"
                    name="url"
                    value={formData.url}
                    onChange={handleChange}
                    className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                    required
                  />
                </div>
              </div>

              {/* Views */}
              <div>
                <label className="text-white block mb-1">Views</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                    <IoEye className="text-2xl text-[#32e30e] " />
                  </span>
                  <input
                    type="number"
                    name="views"
                    value={formData.views}
                    onChange={handleChange}
                    min="50"
                    className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                    required
                  />
                </div>
              </div>

              {/* Type */}
              <div>
                <label className="text-white block mb-1">Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
                >
                  <option value="" disabled>
                      -- Select Type --
                    </option>
                  <option >Iframe</option>
                  <option >Direct Link</option>
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="text-white block mb-1">Duration</label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
                >
                  <option value="" disabled>
                      -- Select duration --
                    </option>
                  <option >
                    10 seconds (40 Tokens/View, Min 50 Views)
                  </option>
                  <option >
                    15 seconds (50 Tokens/View, Min 50 Views)
                  </option>
                  <option >
                    30 seconds (75 Tokens/View, Min 50 Views)
                  </option>
                </select>
              </div>

              {/* Create Campaign Button */}
              <button
                type="submit"
                className="w-full main-btn text-white py-2 rounded-md font-bold"
              >
                {isEditing ? "Update Task" : "Create Campaign"}
                
              </button>
            </form>
          </div>
        </div>

         {/* Task managment card */}
                <div className="container mx-auto px-3">
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="bg-gray-800 p-4 rounded-md shadow-lg ">
                      <h3 className="text-white text-lg font-bold text-start">{task.name}</h3>
                      <p className="text-[#32e30e] text-start">Type: {task.type}</p>
                      <p className="text-white text-start">
                      Views: {task.views}
                      </p>
                      <p className="text-white text-start">
                      Duration: {task.duration}
                      </p>
        
                      <div className="flex items-center justify-between mt-4">
                        <button
                          onClick={() => toggleTaskStatus(task.id)}
                          className="text-white bg-[#32e30e] p-2 rounded-md"
                        >
                          {task.isRunning ? <FaPause /> : <FaPlay />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEdit(task)}
                          className="text-white main-btn p-2 rounded-md"
                        >
                          <FaEdit />
                        </button>
                      </div>
                       {/* Task Delete */}
              <div className="flex justify-center mt-5">
              <button
        className="main-btn rounded w-full"
        onClick={() => handleDelete(task.id)}
      >
        Delete
      </button>
              </div>
                    </div>
                  ))}
                </div>
                </div>
      </div>
    </>
  );
};

export default PTC;
