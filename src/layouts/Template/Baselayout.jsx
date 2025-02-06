import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../../components/Loadercontent";
import { API } from "../../Hooks/config";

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
        const response = await fetch(
          `${API.ABOUT_PRIVACY_URL}?filters[slug]=${page}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data from the API");
        }

        const result = await response.json();

        // Extract the relevant data
        const apiData = result.data || []; // Adjust based on API response structure
        setFilteredData(apiData.length > 0 ? apiData : null);
       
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
    <section className="back-img">
      <div className="flex w-full">
      <div className="container mx-auto px-4 py-8">
        {filteredData.map((item) => (
          <div key={item.id} className="py-4">
            <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-[#2f8f02] from-10% via-green-500 via-30% to-[#0e23e3] to-90% text-5xl">
              {item.Title}
            </h1>
            <p className="mt-2 text-[#adadad] text-start">{item.pageContent}</p>
          </div>
        ))}
      </div>
      </div>
      
    </section>
  );
};

export default BaseLayout;
