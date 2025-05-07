import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../components/Loadercontent";
import { API } from "../../Hooks/config";
import './Base.css'

const BaseLayout = () => {
  const { page } = useParams(); // Get the slug from the URL
  const [filteredData, setFilteredData] = useState(null); // State to hold fetched data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch data from the API using the slug
        const response = await fetch(`${API.GAMRNAPI}page.php?slug=${page}`);
         console.log(response)
        if (!response.ok) {
          throw new Error("Failed to fetch data from the API");
        }

        const result = await response.json();
        setFilteredData(result);
        console.log(result)
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page]); // Re-run when the URL slug changes

  if (loading) {
    return <h2 className="text-center text-gray-500 h-screen justify-center items-center flex">
      <Loader/>
    </h2>;
  }

  if (error) {
    return <h2 className="text-center text-red-500 h-screen justify-center items-center flex ">{error}</h2>;
  }

  if (!filteredData) {
    return <h1 className="text-center text-red-500 h-screen flex items-center justify-center">Coming Soon!</h1>;
  }

  return (
    <section className="back-img h-screen">
      <div className="flex w-full">
      <div className="container mx-auto px-4 py-8">
      
          <div className="py-4">
            <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-5xl">
            {filteredData.page.title}
            </h1>
            <div className="mt-2 text-[#adadad] text-start content-container"
            dangerouslySetInnerHTML={{ __html: filteredData.page.content }} // Render HTML content safely
            ></div>
          </div>
       
      </div>
      </div>
      
    </section>
  );
};

export default BaseLayout;
