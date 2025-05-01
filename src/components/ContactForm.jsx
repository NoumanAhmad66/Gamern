import { useState } from "react";
import { API } from "../Hooks/config";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState(""); // For success/error messages
  
    
  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
     
    try {
      const response = await fetch(`${API.GAMRNAPI}contact.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(), // API expects data under the "data" key
      });
       console.log(response);
      if (response.ok) {
        setFormStatus("Your message has been sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // Reset form fields
      } else {
        setFormStatus("Failed to send your message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
      setFormStatus("An error occurred. Please try again later.");
    }
  };
   
  return (
    <>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="w-full">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 capitalize shadow-md"
            placeholder="Name*"
            required
          />
        </div>
        <div className="w-full">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 shadow-md"
            placeholder="Email*"
            required
          />
        </div>
        <div className="w-full flex flex-col">
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full h-28 p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 shadow-md"
            id="exampleFormControlTextarea1"
            rows="3"
            placeholder="Write your message here..."
            required
          ></textarea>
        </div>
        <div className="w-full">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
              required
            />
            <label className="text-gray-700">Agree to terms and conditions</label>
          </div>
        </div>
        <div className="w-full">
          <button type="submit" className="main-btn rounded-md">
            Submit form
          </button>
        </div>
        {/* Display form status */}
        {formStatus && (
          <p className={`mt-4 ${formStatus.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
            {formStatus}
          </p>
        )}
      </form>
    </>
  );
};

export default ContactForm;
