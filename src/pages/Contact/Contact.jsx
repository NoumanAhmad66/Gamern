import ContactForm from "../../components/ContactForm"
import { MdEmail } from "react-icons/md";
import { FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";
import { FaLink } from "react-icons/fa";

function Contact() {
  return (
    <>
  <section className="bg-[#F5F7FB] py-5 lg:px-4">
    <div className="container mx-auto p-4">
    <div className="grid grid-cols-1 md:grid-cols-2 mb-8 lg:px-4 lg:gap-5 gap-3 ">
    {/* Left Column */}
    <div className="w-full">
      <h4 className="mb-6 text-lg font-semibold">
        Reach out to us for expert guidance and support in achieving Gamearn.
      </h4>
      <ContactForm />
    </div>

    {/* Right Column */}
    <div className="w-full">
      {/* Contact Info Box */}
      <div className="bg-white shadow-lg rounded-lg p-6 mt-14">
        <h4 className="text-xl font-semibold">Contact Info</h4>
        <div className="flex items-center mt-6 mb-4">
          <div className="w-5 text-gray-500">
            {/* Placeholder for Icon */}
            <IoIosCall className="icon text-blue-800" />
          </div>
          <div className="flex-1 pl-2">
            <h6 className="font-medium">Phone-Number</h6>
          </div>
          <div className="flex-1 text-right">
            <h6 className="text-gray-700">+301-337-2290</h6>
          </div>
        </div>

        <div className="flex items-center mb-4">
          <div className="w-5 text-gray-500">
            {/* Placeholder for Icon */}
            <MdEmail className="icon text-blue-800"/>
          </div>
          <div className="flex-1 pl-2">
            <h6 className="font-medium">Email</h6>
          </div>
          <div className="flex-1 text-right">
            <h6 className="text-gray-700">Support@gamearn.xyz</h6>
          </div>
        </div>
      </div>

      {/* Follow Us Box */}
      <div className="bg-gray-800 rounded-md shadow-[#0e23e36c] shadow-xl  border-b-4  border-[#2f8f02] p-6 mt-8 flex justify-between items-center">
        <h4 className="text-white text-xl font-semibold">Follow Us</h4>
        <ul className="flex gap-4 mt-4">
          <li>
            <FaTiktok className="text-white" />
          </li>
          <li>
            <FaYoutube className="text-white"  />
          </li>
        </ul>
      </div>
    </div>
  </div>
    </div>
</section>

      </>
  )
}

export default Contact