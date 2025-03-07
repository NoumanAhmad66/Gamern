import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { IoChevronBack } from "react-icons/io5";

const TaskDetail = () => {
  const { id } = useParams(); // get task id from URL
  const [task, setTask] = useState(null);
  const [textProof, setTextProof] = useState("");
  const [imageProof, setImageProof] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Retrieve tasks from localStorage and find the matching task
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const foundTask = storedTasks.find((t) => String(t.id) === id);
    setTask(foundTask);
  }, [id]);

  const handleProofSubmit = (e) => {
    e.preventDefault();

    // Here you could validate and/or store the proof submission.
    // For now, we simply show an alert and mark as submitted.
    alert("Proof submitted successfully!");
    setSubmitted(true);

    // Optionally, store the proof submission (for example, by task id)
    // const proofSubmissions = JSON.parse(localStorage.getItem("proofSubmissions")) || {};
    // proofSubmissions[id] = { textProof, imageProof };
    // localStorage.setItem("proofSubmissions", JSON.stringify(proofSubmissions));
  };

  if (!task) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
        <p>Task not found!</p>
        <Link to="/" className="text-blue-500 mt-4">
          Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F7FB] md:py-5  pb-5 md:px-2">
        <div className="container mx-auto md:px-3 ">
        <Link to="/user/tasks" className="text-black mb-4 flex items-center text-lg font-medium">
        <IoChevronBack className="text-black md:text-2xl"/> Back to Tasks
        </Link>
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
        <h1 className="md:text-2xl mb-0">Title: {task.taskName}</h1>
        </div>
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5">
          <h1 className="md:text-2xl mb-3">Task Description:</h1>
          <div
            className="prose prose-invert mt-2 text-slate-500"
            dangerouslySetInnerHTML={{ __html: task.taskDescription }}
          ></div>
        </div>
        <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5">
          <h1 className="text-lg font-normal mb-0 text-red-600">Proof Requirement :{" "}
          {task.proofRequired ? task.proofRequired : "None"}
          </h1>
        </div>

        {/* Proof Submission Section */}
        {task.proofRequired && !submitted && (
          <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5">
            <h2 className="text-2xl font-semibold mb-2 text-slate-500">Submit Proof</h2>
            <form onSubmit={handleProofSubmit}>
              {(task.proofRequired === "Text" ||
                task.proofRequired === "Both") && (
                <div className="mb-4">
                  <label className="text-white block mb-1">Text Proof:</label>
                  <textarea
                    value={textProof}
                    onChange={(e) => setTextProof(e.target.value)}
                    placeholder="Enter your proof here..."
                    className="w-full p-2 rounded-e-md bg-gray-800 text-white border border-gray-600"
                    required={task.proofRequired === "Text"}
                  ></textarea>
                </div>
              )}
              {(task.proofRequired === "Image" ||
                task.proofRequired === "Both") && (
                <div className="mb-4">
                  <label className="text-white block mb-1">Image Proof:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageProof(e.target.files[0])}
                    className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600"
                    required={task.proofRequired === "Image"}
                  />
                </div>
              )}
              <button
                type="submit"
                className="main-btn rounded-md"
              >
                Submit Proof
              </button>
            </form>
          </div>
        )}
        {submitted && (
          <div className="bg-green-600 p-4 rounded">
            <p>Proof submitted successfully!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskDetail;
