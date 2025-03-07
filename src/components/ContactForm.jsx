import { useState } from "react";
import { API } from "../Hooks/config";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Message: "",
    Timestamp: "",
  });

  const [formStatus, setFormStatus] = useState(""); // For success/error messages
  
     // Generate timestamp in the required format
     const generateTimestamp = () => {
      const now = new Date(); // Current date and time
      return now.toISOString(); // Convert to ISO 8601 format
    };
  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
     
     // Add the current timestamp before submitting the form
     const dataWithTimestamp = {
      ...formData,
      Timestamp: generateTimestamp(),
    };

    try {
      const response = await fetch(`${API.GAMRNAPI}contact-submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: dataWithTimestamp }), // API expects data under the "data" key
      });

      if (response.ok) {
        setFormStatus("Your message has been sent successfully!");
        setFormData({ Name: "", Email: "", Message: "", Timestamp: ""  }); // Reset form fields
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
            name="Name"
            value={formData.Name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 capitalize shadow-md"
            placeholder="Name*"
            required
          />
        </div>
        <div className="w-full">
          <input
            type="email"
            name="Email"
            value={formData.Email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline focus:outline-green-600 shadow-md"
            placeholder="Email*"
            required
          />
        </div>
        <div className="w-full flex flex-col">
          <textarea
            name="Message"
            value={formData.Message}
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
