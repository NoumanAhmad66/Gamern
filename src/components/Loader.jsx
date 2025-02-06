import Lottie from "lottie-react";
import loader from "../assets/lottieloader/loading.json";

const Loader = () => {
  
  return (
    <>
      <div>
        <Lottie animationData={loader}  speed={0.5} />
      </div>
    </>
  );
};

export default Loader;
