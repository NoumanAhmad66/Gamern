import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TbWorld } from "react-icons/tb";
import { FaMessage } from "react-icons/fa6";
import { IoEye } from "react-icons/io5";
import JoditEditor from "jodit-react";
import { FaPlay, FaPause, FaEdit, FaLink } from "react-icons/fa";

const CreateTask = () => {
  const editor = useRef(null);
  const [taskName, setTaskName] = useState("");
  const [proofRequired, setProofRequired] = useState("");
  const [total, setTotal] = useState(1);
  // const [taskFrequency, setTaskFrequency] = useState("");
  // const [category, setCategory] = useState("");
  const [costPerToken, setCostPerToken] = useState(500);
  const [maxApprovalTime, setMaxApprovalTime] = useState(6);
  const [taskDescription, setTaskDescription] = useState("");
  // const [thumbnail, setThumbnail] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [openWallet, setOpenWallet] = useState(false);
  const [amount, setAmount] = useState(0.5);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create the new task data
    const taskData = {
      id: isEditing !== null ? isEditing : Date.now(), // If editing, keep the old id
      taskName,
      proofRequired,
      total,
      costPerToken,
      maxApprovalTime,
      taskDescription,
      completedTasks: 0,
      isRunning: false,
    };

    // Load existing tasks from localStorage
    const existingTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let updatedTasks;

    if (isEditing !== null) {
      // Update the task: map over existing tasks and replace the one with matching id
      updatedTasks = existingTasks.map((task) =>
        task.id === isEditing ? taskData : task
      );
      setIsEditing(null);
    } else {
      // Add a new task
      updatedTasks = [...existingTasks, taskData];
    }

    // Save the updated tasks array back to localStorage
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    // Update the state
    setTasks(updatedTasks);

    // Reset the form
    resetForm();
  };

  // Load tasks from localStorage when the component mounts
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);
  const resetForm = () => {
    setTaskName("");
    setProofRequired("");
    setTotal(1);
    // setTaskFrequency("");
    // setCategory("");
    setCostPerToken(1);
    setMaxApprovalTime(6);
    setTaskDescription("");
    // setThumbnail(null);
  };

  const handleEdit = (task) => {
    setTaskName(task.taskName);
    setProofRequired(task.proofRequired);
    setTotal(task.total);
    // setTaskFrequency(task.taskFrequency);
    // setCategory(task.category);
    setCostPerToken(task.costPerToken);
    setMaxApprovalTime(task.maxApprovalTime);
    setTaskDescription(task.taskDescription);
    // setThumbnail(task.thumbnail);
    setIsEditing(task.id);
    // Scroll to the top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTaskStatus = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, isRunning: !task.isRunning } : task
      )
    );
  };
  const min = 6;
  const max = 48;

  // Calculate percentage for dynamic background
  const percentage = ((maxApprovalTime - min) / (max - min)) * 100;

  const handleDeposit = () => {
    console.log(`Depositing ${amount} USD `);
    // Add API call for deposit
  };

  const handleDelete = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  return (
    <>
      <div className="bg-[#F5F7FB] md:py-5  pb-5 md:px-2">
        <div className="container mx-auto md:px-3 ">
          <div className="bg-[#222629] p-6 md:rounded-lg shadow-lg">
            <h2 className="text-[#32e30e] text-3xl mb-3 text-center">
              {isEditing ? "Edit Task" : "Create a Task"}
            </h2>

            {/* Balance & Deposit Button */}
            <div className="flex justify-between mb-4">
              <span className="main-btn text-white px-3 py-1 rounded-md">
                Available Tokens: 0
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
                <label className="text-white block mb-1">Task Name</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                    <TbWorld className="text-2xl text-[#32e30e] " />
                  </span>
                  <input
                    type="text"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                    placeholder="Task Name"
                    className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                    required
                  />
                </div>
              </div>
              {/* Proof */}
              <div className="flex justify-between">
                <div className="w-[45%]">
                  <label className="text-white block mb-1">
                    Proof Required
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                      <FaMessage className="text-2xl text-[#32e30e] " />
                    </span>
                    <select
                      name="Proof Required"
                      value={proofRequired}
                      onChange={(e) => setProofRequired(e.target.value)}
                      className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                      required
                    >
                      <option value="" disabled>
                        -- Select --
                      </option>
                      <option value="Text">Text</option>
                      <option value="Image">Image</option>
                      <option value="Both">Both</option>
                    </select>
                  </div>
                </div>
                <div className="w-[45%]">
                  <label className="text-white block mb-1">Total Worker</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                      <IoEye className="text-2xl text-[#32e30e] " />
                    </span>
                    <input
                      type="number"
                      name="task"
                      min="1"
                      placeholder="Maximum number of tasks can be created"
                      value={total}
                      onChange={(e) => setTotal(e.target.value)}
                      disabled={isEditing !== null}
                      className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                      required
                    />
                  </div>
                </div>
              </div>
              {/* Total */}
              <div className="flex justify-between">
                {/* Task frequency */}
                {/* <div className="w-[45%]">
                  <label className="text-white block mb-1">
                    Task Frequency
                  </label>
                  <select
                    className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
                    value={taskFrequency}
                    required
                    onChange={(e) => setTaskFrequency(e.target.value)}
                  >
                    <option value="" disabled>
                      -- Select Frequency --
                    </option>
                    <option>One Forever</option>
                    <option>Once every day</option>
                    <option>Once every 3 days</option>
                  </select>
                </div> */}
              </div>
              {/* Category/type */}
              {/* <div className="flex justify-between">
                <div className="w-full">
                  <label className="text-white block mb-1">Category</label>
                  <select
                    className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
                    value={category}
                    required
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="" disabled>
                      -- Select Category --
                    </option>
                    <option>Website</option>
                    <option>Mobile App</option>
                    <option>SignUp</option>
                    <option>Other</option>
                  </select>
                </div>
              </div> */}
              {/* Cost for each complete */}
              <label className="text-white block mb-1">
                Token for each Task
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 bg-transparent border rounded-e-0 border-gray-600 border-e-0 rounded-s-md">
                  <FaLink className="text-2xl text-[#32e30e] " />
                </span>
                <input
                  type="number"
                  value={costPerToken}
                  onChange={(e) => setCostPerToken(e.target.value)}
                  disabled
                  className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                />
              </div>
              <input
                type="range"
                min="6"
                max="48"
                value={maxApprovalTime}
                onChange={(e) => setMaxApprovalTime(e.target.value)}
                className="w-full custom-range mt-8"
                style={{
                  background: `linear-gradient(to right, #32e30e ${percentage}%, white ${percentage}%)`,
                }}
              />
              <div className="flex justify-between mt-3">
                <p>
                  Max Approval Time:{" "}
                  <span className="bg-[#32e30e]  p-1 rounded-lg">
                    {maxApprovalTime} hours
                  </span>
                </p>
                <p>
                  Task Cost:{" "}
                  <span className="text-[#32e30e]">
                    {(costPerToken * total).toFixed(3)}
                  </span>{" "}
                  at {total} Total
                </p>
              </div>

              {/* Choose file */}
              {/* <div>
              <input
                type="file"
                onChange={(e) => setThumbnail(e.target.files[0])}
                className="w-full p-2 rounded-md bg-gray-800 text-white border border-gray-600"
              />
              <p>
                Upload an image associated with your task to make it stand out
                more. Do not use this box for proof examples. Image ratio of 1:1
                will display best, or square images.
              </p>
              </div> */}

              {/* Editor */}
              {/* Rich Text Editor */}
              <div>
                <label className="text-white block mb-1">
                  Task Description
                </label>
                <JoditEditor
                  ref={editor}
                  value={taskDescription}
                  onChange={(newContent) => setTaskDescription(newContent)}
                  required
                  className="custom-editor"
                />
              </div>
              <div className="flex justify-center">
                <button type="submit" className="main-btn rounded w-1/2">
                  {isEditing ? "Update Task" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Task managment card */}
        <div className="container mx-auto px-3">
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="bg-gray-800 p-4 rounded-md shadow-lg "
              >
                <h3 className="text-white text-lg font-bold text-start">
                  {task.taskName}
                </h3>
                {/* <p className="text-[#32e30e] text-start">Category: {task.category}</p> */}
                <p className="text-white text-start">
                  Completed: {task.completedTasks} / {task.total}
                </p>
                <p className="text-white text-start">
                  Status:{" "}
                  {task.completedTasks >= task.total ? "Completed" : "Pending"}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[#32e30e] text-start mb-0">
                    Remaining Balance:{" "}
                    {(task.costPerToken * task.total).toFixed(2)}
                  </p>
                  <button
                    onClick={() => setOpenWallet(!openWallet)}
                    className="text-white bg-[#32e30e] p-1 rounded-md text-sm font-semibold"
                  >
                    {openWallet ? "Close" : "Deposit"}
                  </button>
                </div>

                {/* Edit or play&pause task */}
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
                    className="text-white bg-[#32e30e] p-2 rounded-md"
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
                {/* Add Payment */}
                <div
                  className={`transition-all duration-500 overflow-hidden ${
                    openWallet ? "max-h-[500px] mt-4" : "max-h-0"
                  }`}
                >
                  <div>
                    <label className="block text-white">
                      Amount (Minimum 0.5 USD)
                    </label>
                    <input
                      type="number"
                      min="0.5"
                      step="0.000001"
                      value={amount}
                      onChange={(e) => setAmount(parseFloat(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 shadow-md text-slate-600"
                    />
                  </div>
                  <button
                    onClick={handleDeposit}
                    className="main-btn w-[40%] mx-auto mt-4 rounded-xl"
                  >
                    ADD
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

export default CreateTask;
