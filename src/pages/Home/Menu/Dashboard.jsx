import { dashboardStats, menuitem } from "../../../constants";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const earnItems =
    menuitem.find((data) => data.title === "Earn")?.subItems || [];
  return (
    <>
      <div className="bg-[#F5F7FB] py-5  md:px-2">
        <section className="md:mx-2">
          <div className="container mx-auto md:px-3 px-4 text-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-2 md:py-5">
              {dashboardStats.map((data, index) => (
                <div
                  key={index}
                  className="bg-[#222629] py-5 px-3 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0"
                >
                  <div className="flex gap-7">
                    <div className="flex flex-wrap justify-around gap-1">
                      {data.icon && (
                        <data.icon className="text-[#32e30e] text-5xl" />
                      )}
                      {data.icon1 && (
                        <data.icon1 className="text-sky-600 text-4xl" />
                      )}
                      {data.icon2 && (
                        <data.icon2 className="text-[#FF0033] text-4xl" />
                      )}
                      <svg width="0" height="0">
                        <defs>
                          <linearGradient
                            id="gradientId"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop stopColor="#ec4899" offset="0%" />
                            <stop stopColor="#8b5cf6" offset="100%" />
                          </linearGradient>
                        </defs>
                      </svg>
                      {data.icon3 && (
                        <data.icon3
                          className="text-4xl fill-current"
                          style={{ fill: "url(#gradientId)" }}
                        />
                      )}
                    </div>

                    <div className="flex flex-col text-left">
                      <h3 className="text-slate-400 md:mb-0 mb-2">
                        {data.title}
                      </h3>
                      {data.value && <p>{data.value}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="md:mx-2 md:mt-0 mt-5">
          <div className="container mx-auto md:px-3 px-4 text-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 md:gap-12 gap-10 md:py-8">
              {earnItems.map((data, index) => (
                <div
                  key={index}
                  className="relative bg-[#222629] lg:h-80 h-56 flex flex-col justify-center  py-5 px-4 rounded-md shadow-[#0e23e36c] shadow-xl  hover:-translate-y-3 transition duration-700 ease-in-out cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0"
                >
                  <div className="absolute top-[-40px] left-[15px]">
                    <img
                      loading="lazy"
                      src={data.image}
                      className="lg:h-40 lg:w-40 h-24 w-24 object-contain contrast-125 filter drop-shadow-[1px_1px_20px_#0e23e36c]"
                    />
                  </div>

                  <div className="flex flex-col text-end md:mr-5">
                    <h1 className="lg:text-5xl text-3xl mb-0 text-[#2f8f02]">
                      {data.title}
                    </h1>
                    <h2 className=" uppercase  bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% lg:text-2xl text-xl ">
                      {data.label}
                    </h2>
                  </div>
                  <div className="main-btn mx-auto rounded-2xl mt-8 md:w-[70%] w-full">
                    <Link to={data.link} className="lg:text-base text-xs">
                      {data.Linklabel}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Dashboard;
