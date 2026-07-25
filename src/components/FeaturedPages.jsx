import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const FeaturedPages = () => {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const res = await API.get("/pages");
      setPages(res.data.pages);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="bg-zinc-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-500 uppercase tracking-widest font-semibold">
            CMS Pages
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Featured Pages
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
            Every page below is loaded directly from the Content Management
            System. Whenever an administrator creates, edits, or deletes a page,
            this section updates automatically without changing the frontend
            code.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {pages.map((page) => {

            const paragraph =
              page.blocks?.find(
                (block) => block.type === "paragraph"
              )?.content || "No description available.";

            return (
              <div
                key={page._id}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300"
              >

                <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mb-6">
                  📄
                </div>

                <h3 className="text-2xl font-bold">
                  {page.title}
                </h3>

                <p className="text-gray-400 mt-5 leading-8">
                  {paragraph.substring(0, 140)}...
                </p>

 <Link
  to={`/${page.slug}`}
  className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
>
  Read More →
</Link>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default FeaturedPages;