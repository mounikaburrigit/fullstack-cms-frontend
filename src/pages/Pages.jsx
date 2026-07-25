import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Pages = () => {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const res = await API.get("/pages");
      setPages(res.data.pages);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-10">All Pages</h1>

        <div className="space-y-5">
          {pages.map((page) => (
            <div
              key={page._id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex justify-between items-center"
            >
              <div>
                <h2 className="text-2xl font-bold">{page.title}</h2>
                <p className="text-gray-400">Slug: {page.slug}</p>
              </div>

              <Link
                to={`/${page.slug}`}
                className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Read More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pages;