
import { Link } from "react-router-dom"
import useFetchBlogs from "../Hooks/useFetchBlogs";
import Loader from "./Loadercontent";
import { API } from "../Hooks/config";

const BlogCard = ({  showAll, relatedBlogs,showRelated,searchQuery= "" }) => {

  const { blogs, loading, error } = useFetchBlogs(
   `${API.GAMRNAPI}articles?populate=*`
  );

  const filterBlogs = (blogs) => {
    const normalize = (str) => (str ? str.toLowerCase().replace(/\s+/g, "") : ""); // Handle undefined or null strings
  
    const trimmedQuery = normalize(searchQuery.trim()); // Normalize the search query
  
    if (!trimmedQuery) return blogs; // If the trimmed query is empty, return all blogs
  
    return blogs.filter((blog) => {
      const titleMatch = normalize(blog.title).includes(trimmedQuery); // Normalize title and check
      const contentMatch = normalize(blog.content).includes(trimmedQuery); // Normalize content and check
      return titleMatch || contentMatch; // Match if either title or content contains the query
    });
  };
  
  
  // Determine which blogs to display based on the props
  const displayedBlogs = showAll
    ? filterBlogs(blogs) // Show all blogs if `showAll` is true
    : showRelated
    ? (relatedBlogs || blogs).slice(0, 5) // Show up to 5 related blogs
    : (relatedBlogs || blogs).slice(0, 3); // Show 3 blogs

  // Error and loading handling
  if (loading) {
    return <div className="justify-center items-center flex">
     <Loader/>
    </div>;
  }

  if (error) {
    return <h2 className="text-center text-red-500">{error}</h2>;
  }

  if (displayedBlogs.length === 0) {
    return <h2 className="text-center text-red-500">No blogs available</h2>;
  }
  
 

  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:p-11 md:mt-10 mt-11">
             
              {displayedBlogs.map((card, index) => (
                
                <div
                  className="relative p-1 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:opacity-100 transition-transform duration-300 transform  "
                  key={index}
                >
                  {/* Rotating border effect */}

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2f8f02] via-lime-700 to-[#0e23e3] animate-spin-slow blur-xl opacity-70"></div>

                  {/* Card Content */}
                  <div className="relative bg-white rounded-xl p-4 shadow-md  h-full items-start flex flex-col">
                   
                    <img
                      src={`https://admin.gamern.xyz${card.cover.formats.medium.url}`}
                      alt={card.title}
                      className="rounded-lg w-full h-48 object-cover"
                      loading="lazy"
                    />
                   
                    <div className="mt-4 text-start h-24">
                      <h3 className=" text-gray-800">
                        {card.title?.length > 33 ? (
                          <>
                            {card.title.slice(0, 33)}
                            <span className="text-blue-500">...</span>
                          </>
                        ) : (
                          card.title
                        )}
                      </h3>
                      <p className="text-sm text-gray-600 mt-2 text-start">
                        {card.content?.length > 130 ? (
                          <>
                            {card.content.slice(0, 130)}
                            <span className="text-blue-500 font-black ml-1">
                              .....
                            </span>
                          </>
                        ) : (
                          card.content
                        )}
                      </p>
                    </div>
                    <div className="mt-2">
                    <Link to={`/article/${card.slug}`}>
                    <button  className="btn-2">
                        Read More
                      </button>
                    </Link>
                    </div>
                  </div>
                </div>
                     
              ))}
              
           
            
            </div>
          
    </>
  )
}

export default BlogCard