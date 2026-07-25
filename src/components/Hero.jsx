import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Hero = () => {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomePage();
  }, []);

  const fetchHomePage = async () => {
    try {
      const res = await API.get("/pages/home");
      setPage(res.data.page);
    } catch (error) {
      console.log("Error fetching home page:", error);
      setPage(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white text-3xl">
        Loading...
      </div>
    );
  }

  if (!page) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white text-2xl">
        Home page not found. Please create a page with the slug <b className="ml-2">home</b>.
      </div>
    );
  }

  const heading =
    page.blocks?.find((block) => block.type === "heading")?.content || "";

  const paragraph =
    page.blocks?.find((block) => block.type === "paragraph")?.content || "";

  return (
    <section className="bg-black text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Section */}
        <div>
          <span className="inline-block bg-white/10 border border-gray-700 px-5 py-2 rounded-full text-sm">
            🚀 Content Management System
          </span>

          <h1 className="text-6xl lg:text-7xl font-extrabold mt-8">
            {page.title}
          </h1>

          <h2 className="text-3xl text-blue-400 font-semibold mt-6">
            {heading}
          </h2>

          <p className="text-gray-300 text-xl leading-8 mt-6">
            {paragraph}
          </p>

          <p className="text-gray-400 mt-6 leading-8">
            Our CMS platform enables administrators to manage pages,
            categories, media, and website settings through a secure admin
            dashboard. Changes made in the dashboard are reflected instantly on
            the public website.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              to="/pages"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
            >
              Explore Pages
            </Link>

            <Link
              to="/contact"
              className="border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-xl font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8 shadow-xl">
          <h3 className="text-2xl font-bold mb-8">CMS Dashboard</h3>

          <div className="space-y-4">
            <div className="bg-zinc-800 rounded-xl p-4 flex justify-between">
              <span>📄 Pages</span>
              <span className="text-green-400">Active</span>
            </div>

            <div className="bg-zinc-800 rounded-xl p-4 flex justify-between">
              <span>📂 Categories</span>
              <span className="text-green-400">Updated</span>
            </div>

            <div className="bg-zinc-800 rounded-xl p-4 flex justify-between">
              <span>🖼 Media</span>
              <span className="text-green-400">Ready</span>
            </div>

            <div className="bg-zinc-800 rounded-xl p-4 flex justify-between">
              <span>⚙ Settings</span>
              <span className="text-green-400">Online</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;