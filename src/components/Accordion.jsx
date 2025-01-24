import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";

import { useAutoAnimate } from "@formkit/auto-animate/react";


  
  const Accordion = (props) => {
    const [animationParent] = useAutoAnimate();
    const [isAccordionOpen, setAccordion] = useState(
      props.isAccordionOpen || false
    );
    function toggleAccordion() {
      setAccordion(!isAccordionOpen);
    }
    return (
        <div ref={animationParent} className="flex flex-col gap-4 p-4 bg-white rounded-r-xl shadow shadow-white justify-center border-l-4 border-l-[#2f8f02] ">
        {/* q */}
        <h3
          onClick={toggleAccordion}
          className="gap-2  sm:text-lg font-semibold cursor-pointer m-0 text-start flex"
        >
          <span>{props.question}</span>
          {isAccordionOpen ? (
            <IoIosArrowUp className=" h-5 w-5 bg-clip-text ms-auto" />
          ) : (
            <IoIosArrowDown className=" h-5 w-5 bg-clip-text ms-auto"/>
          )}
        </h3>
        {/* ans */}
        {isAccordionOpen && (
          <p className="text-sm sm:text-base text-gray-500 text-start">{props.answer}</p>
        )}
      </div>
    )
  }
  
  export default Accordion
