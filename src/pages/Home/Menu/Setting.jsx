import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserEdit, FaUser } from "react-icons/fa";
import { MdEmail, MdPassword } from "react-icons/md";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { API } from "../../../Hooks/config";
import Loader from "../../../components/Loadercontent";

const Setting = () => {
  const navigate = useNavigate();

  const [editField, setEditField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(""); // ✅ New state for success message
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Fetch user data on mount
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("User not authenticated");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API.GAMRNAPI}me.php`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserData({
            name: data.user_name,
            email: data.email,
            password: "New Password",
          });
        } else {
          const err = await response.json();
          setError(err.error || "Failed to fetch user data.");
        }
      } catch (err) {
        setError("An error occurred while fetching user data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleEdit = (field) => {
    setEditField(field);
    if (field === "password") {
      setUserData((prev) => ({ ...prev, password: "" }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("User not authenticated");
      return;
    }

    const payload = {
      name: userData.name,
      email: userData.email,
    };

    if (userData.password && userData.password.trim() !== "") {
      payload.password = userData.password;
    }

    try {
      const response = await fetch(`${API.GAMRNAPI}me.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload), // ✅ Fix: properly send JSON body
      });

      const resText = await response.text();
      const data = JSON.parse(resText);

      if (response.ok && data.success) {
        setMessage("User settings updated successfully."); // ✅ show success message
        setError("");
        setEditField(null);
        setUserData((prev) => ({
          ...prev,
          password: "", // Clear password after save
        }));
      } else {
        setError(data.error || "Failed to update settings.");
        setMessage("");
      }
    } catch (err) {
      setError("An error occurred while updating settings.");
      setMessage("");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="justify-center items-center flex h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="bg-[#F5F7FB] py-5 md:px-2">
      <section className="md:mx-2">
        <div className="container mx-auto md:px-3 px-4 text-center">
          <div className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-md hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4 border-[#2f8f02] mt-5 lg:mt-0">
            <h2 className="text-2xl text-white text-center mb-6">Settings</h2>
            <div className="md:w-1/2 w-full">
              {/* Username Field */}
              <div className="relative flex items-center mb-4 rounded-md bg-white ps-7 pe-3 py-1.5 placeholder:text-black sm:text-sm/6">
                <FaUser className="text-gray-500" />
                <input
                  type="text"
                  name="name"
                  value={userData.name}
                  onChange={handleChange}
                  disabled={editField !== "name"}
                  className="w-full bg-transparent p-2 outline-none"
                />
                <FaUserEdit
                  className={`absolute right-2 cursor-pointer ${
                    editField === "name" ? "text-green-500" : "text-gray-500"
                  } hover:text-green-500`}
                  onClick={() => handleEdit("name")}
                />
              </div>

              {/* Email Field */}
              <div className="relative flex items-center mb-4 rounded-md bg-white ps-7 pe-3 py-1.5 placeholder:text-black sm:text-sm/6">
                <MdEmail className="text-gray-500" />
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  disabled
                  className="w-full bg-transparent p-2 outline-none"
                />
              </div>

              {/* Password Field */}
              <div className="relative flex items-center mb-4 rounded-md bg-white ps-7 pe-3 py-1.5 placeholder:text-black sm:text-sm/6">
                <MdPassword className="text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={userData.password}
                  onChange={handleChange}
                  disabled={editField !== "password"}
                  className="w-full bg-transparent p-2 outline-none"
                />
                {showPassword ? (
                  <AiFillEyeInvisible
                    className="absolute right-8 cursor-pointer text-gray-500 hover:text-green-500"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <AiFillEye
                    className="absolute right-8 cursor-pointer text-gray-500 hover:text-green-500"
                    onClick={() => setShowPassword(true)}
                  />
                )}
                <FaUserEdit
                  className={`absolute right-2 cursor-pointer ${
                    editField === "password"
                      ? "text-green-500"
                      : "text-gray-500"
                  } hover:text-green-500`}
                  onClick={() => handleEdit("password")}
                />
              </div>

              {/* Buttons */}
              {editField && (
                <div className="flex justify-between">
                  <button
                    className="main-btn text-white rounded-lg"
                    onClick={() => {
                      setEditField(null);
                      setUserData((prev) => ({
                        ...prev,
                        password: "New Password",
                      }));
                      setMessage("");
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="main-btn text-white rounded-lg"
                    onClick={handleSave}
                  >
                    Save
                  </button>
                </div>
              )}

              {/* ✅ Feedback messages */}
              {message && <p className="text-green-500 mt-3">{message}</p>}
              {error && <p className="text-red-500 mt-3">{error}</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Setting;
