import { useParams, Link } from "react-router-dom";
import BlogCard from "../../../components/BlogCard.jsx";
import { getRecentArticles } from "../../../utils/RecentblogsFilter.js";
import { FaUserEdit } from "react-icons/fa";
import { BiSolidCategory } from "react-icons/bi";
import { CiCalendarDate } from "react-icons/ci";
import useFetchBlogs from "../../../Hooks/useFetchBlogs.js";
import { API } from "../../../Hooks/config.js";
import Loader from "../../../components/Loadercontent.jsx";

const Detail = () => {
  const { slug } = useParams(); // Get the blog ID from the route

  const { blogs, loading } = useFetchBlogs(`${API.GAMRNAPI}post.php`);

  // Wait until blogs are loaded
  if (loading) {
    return (
      <div className="justify-center items-center flex h-screen">
        <Loader />
      </div>
    );
    // Display loading message or spinner
  }

  // Find the blog based on slug after blogs are loaded
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) {
    return <p className="text-black">Blog not found!</p>;
  }

  // Filter related posts based on the category
  const relatedPosts = blogs.filter(
    (b) =>
      b.slug !== blog.slug &&
      b.class_list
        .find((cls) => cls.startsWith("category-"))
        .replace("category-", "") ===
        blog.class_list
          .find((cls) => cls.startsWith("category-"))
          .replace("category-", "")
  );
  const recentArticles =
    blogs && blogs.length > 0 ? getRecentArticles(blogs) : [];
  const noRelatedBlogs = !relatedPosts || relatedPosts.length === 0;

  return (
    <>
      <section className="bg-[#F5F7FB] flex h-full">
        <div className="container mx-auto p-4">
          {/* Blog Title, Author, Category, and Date */}
          <div className="mb-6 w-full bg-[#222629] py-11 px-4 rounded-md shadow-[#0e23e36c] shadow-md cursor-pointer border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
            <h1 className="md:text-3xl text-xl">{blog.title.rendered}</h1>
            <dl className="py-2 flex flex-wrap md:w-2/5 md:gap-2 mt-4 md:mt-2 gap-x-4 gap-y-2">
              <div className="flex items-center gap-2">
                <FaUserEdit className="icon-2 text-[#2f8f02]" />
                <h6>{blog.author}</h6>
              </div>
              <div className="flex items-center gap-2">
                <BiSolidCategory className="icon-2 text-[#2f8f02]" />
                <h6>
                {
      blog.class_list
        .find((cls) => cls.startsWith("category-"))
        .replace("category-", "")
    }
                </h6>
              </div>
              <div className="flex items-center gap-2">
                <CiCalendarDate className="icon-2  text-[#2f8f02]" />
                <h6>{new Date(blog.date).toLocaleDateString()}</h6>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-white px-3 py-6 rounded shadow-sm">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Blog Image */}

              <img
                // src={`https://admin.gamern.xyz${blog.cover.formats.medium.url}`}
                // alt={blog.title}
                className="w-full h-[30rem] object-cover rounded-lg mb-6 shadow-lg shadow-[#0e23e36c] "
                loading="lazy"
              />

              {/* Blog Description */}
              <p className="text-gray-700 leading-7 text-start">
                {blog.content.rendered}
              </p>
            </div>

            {/* Sidebar */}
            <div className="bg-[#222629] pt-11 pb-5 px-4 rounded-md shadow-[#0e23e36c] shadow-xl  border-b-4  border-[#2f8f02] mt-5 lg:mt-0">
              <h2 className="mb-4 text-white">Recent Articles</h2>
              <ul className="space-y-4">
                {recentArticles.map((item) => (
                  <li
                    key={item.id}
                    className="hover:translate-x-3 transition duration-700 ease-in-out cursor-pointer hover:text-black"
                  >
                    <Link
                      to={`/article/${item.slug}`}
                      className="text-white hover:text-blue-500"
                    >
                      {item.title.rendered}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <h2 className="mb-4 text-white">Ads Banner</h2>
                <div className="bg-gray-300 h-32 flex items-center justify-center rounded-md">
                  <p className="text-gray-500">Ad Space</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Related Posts */}
      <section className="bg-[#F5F7FB] flex flex-col px-3">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mt-10 text-2xl text-black mb-0">Related Posts</h1>
          <div className="flex items-center justify-center gap-1 mt-2">
            <div className="bg-gradient-to-r from-[#2f8f02] via-green-400 to-[#0e23e3] h-[7px] w-[7px]  rounded-full"></div>
            <div className="bg-gradient-to-r from-[#2f8f02] to-[#0e23e3] h-[2px] w-[5rem] "></div>
            <div className="bg-gradient-to-r from-[#2f8f02] via-green-400 to-[#0e23e3] h-[8.5px] w-[8.5px]  rounded-full"></div>
          </div>
        </div>
        {noRelatedBlogs ? (
          <div className="text-center text-gray-600 my-5">
            No related blog posts available.
          </div>
        ) : (
          <div className="pb-6">
            <BlogCard showRelated={true} relatedBlogs={relatedPosts} />
          </div>
        )}
      </section>
    </>
  );
};

export default Detail;
