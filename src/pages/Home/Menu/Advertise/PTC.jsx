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
    budget: 0,
    costPerView: 0,
  });

  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [userTokens, setUserTokens] = useState(4000);
  const [errorMessage, setErrorMessage] = useState("");
  const [openWallet, setOpenWallet] = useState(null);
  const [addTokens, setAddTokens] = useState("");

  const getCostPerView = (duration) => {
    const match = duration?.match(/\((\d+) coin/);
    return match ? parseInt(match[1], 10) : 0;
  };

  useEffect(() => {
    if (formData.views && formData.duration) {
      const costPerView = getCostPerView(formData.duration);
      setFormData(prev => ({
        ...prev,
        budget: parseInt(prev.views) * costPerView,
        costPerView: costPerView
      }));
    }
  }, [formData.views, formData.duration]);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("task")) || [];
    setTasks(storedTasks);
    const totalSpent = storedTasks.reduce((sum, task) => sum + task.budget, 0);
    setUserTokens(4000 - totalSpent);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.budget || userTokens < formData.budget) {
      setErrorMessage("Not enough tokens. Please add tokens to continue.");
      return;
    }

    const newTask = {
      ...formData,
      id: Date.now(),
      remainingViews: parseInt(formData.views),
      totalViews: parseInt(formData.views),
      costPerView: getCostPerView(formData.duration),
      budget: parseInt(formData.views) * getCostPerView(formData.duration)
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    setUserTokens(prev => prev - newTask.budget);
    localStorage.setItem("task", JSON.stringify(updatedTasks));
    resetForm();
    setErrorMessage("");
  };

  const handleAddBudget = (taskId) => {
    if (!addTokens || isNaN(addTokens)) return;

    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const additionalViews = Math.floor(addTokens / task.costPerView);
        return {
          ...task,
          remainingViews: task.remainingViews + additionalViews,
          totalViews: task.totalViews + additionalViews,
          budget: task.budget + parseInt(addTokens)
        };
      }
      return task;
    });
 
    setTasks(updatedTasks);
    setUserTokens(prev => prev - parseInt(addTokens));
    localStorage.setItem("task", JSON.stringify(updatedTasks));
    setAddTokens("");
    setOpenWallet(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      id: Date.now(),
      name: "",
      description: "",
      url: "",
      views: "",
      type: "",
      duration: "",
      budget: 0,
      costPerView: 0,
    });
  };

  const handleEdit = (task) => {
    setFormData({
      ...task,
      views: task.totalViews.toString(),
    });
    setIsEditing(task.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTaskStatus = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, isRunning: !task.isRunning } : task
      )
    );
  };

  const handleDelete = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
    setUserTokens(prev => prev + tasks.find(t => t.id === taskId).budget);
    localStorage.setItem("task", JSON.stringify(updatedTasks));
  };

  

  return (
    <>
      <div className=" bg-[#F5F7FB] md:py-5  pb-5  md:px-2">
        {/* create ptc */}
        <div className="container mx-auto md:px-3">
          <div className="bg-[#222629] p-6 md:rounded-lg rounded-b-lg shadow-lg md:mt-10">
            <h2 className="text-[#32e30e] text-3xl mb-3 text-center">
              {isEditing ? "Edit Task" : "Create a Campaign"}
            </h2>

            {/* Balance & Deposit Button */}
            <div className="flex justify-between mb-4">
              <span className="main-btn text-white px-3 py-1 rounded-md">
                Available Tokens: {userTokens}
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
                    disabled={isEditing !== null}
                    min="20"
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
                  disabled={isEditing !== null}
                  className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
                >
                  <option value="" disabled>
                    -- Select Type --
                  </option>
                  <option>Iframe</option>
                  <option>Direct Link</option>
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="text-white block mb-1">Duration</label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  disabled={isEditing !== null}
                  className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
                >
                  <option value="" disabled>
                    -- Select duration --
                  </option>
                  <option>10 seconds (40 coin/View)</option>
                  <option>15 seconds (50 coin/View)</option>
                  <option>30 seconds (75 coin/View)</option>
                </select>
              </div>
              <p className="text-[#32e30e] text-start mb-0">
              Budget: {formData.budget} coins
              </p>
              {/* error message */}
              {errorMessage && (
                  <p className="text-red-500 text-center">{errorMessage}</p>
                )}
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
          {tasks.map(task => (
            <div key={task.id} className="bg-gray-800 p-4 rounded-md shadow-lg">
              <h3 className="text-white text-lg font-bold text-start">{task.name}</h3>
              <p className="text-[#32e30e] text-start">Type: {task.type}</p>
              <p className="text-white text-start">
                Total Views: {task.totalViews}
              </p>
              <p className="text-white text-start">
                Remaining Views: {task.remainingViews}
              </p>
              <p className="text-white text-start">Duration: {task.duration}</p>

              <div className="flex items-center justify-between mb-3">
                <p className="text-[#32e30e] text-start mb-0">
                  Budget: {task.budget} coins
                </p>
                <button
                  onClick={() => setOpenWallet(openWallet === task.id ? null : task.id)}
                  className="text-white bg-[#32e30e] p-1 rounded-md text-sm font-semibold"
                >
                  {openWallet === task.id ? "Close" : "Add Budget"}
                </button>
              </div>

              {openWallet === task.id && (
                <div className="mt-2">
                  <input
                    type="number"
                    value={addTokens}
                    onChange={(e) => setAddTokens(e.target.value)}
                    placeholder="Enter tokens to add"
                    className="w-full p-2 rounded-md bg-gray-700 text-white"
                  />
                  <button
                    onClick={() => handleAddBudget(task.id)}
                    className="main-btn w-full mt-2 p-2 rounded-md"
                  >
                    Add {addTokens} tokens ({Math.floor(addTokens / task.costPerView)} views)
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => toggleTaskStatus(task.id)}
                  className="text-white bg-[#32e30e] p-2 rounded-md"
                >
                  {task.isRunning ? <FaPause /> : <FaPlay />}
                </button>
                <button
                  onClick={() => handleEdit(task)}
                  className="text-white main-btn p-2 rounded-md"
                >
                  <FaEdit />
                </button>
              </div>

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
