import { useEffect, useState } from "react";
import API from "../services/api";

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data.categories);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="text-blue-500 uppercase tracking-widest font-semibold">
            Categories
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Browse by Category
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
            Organize and explore your website content using categories.
            Every category displayed below is managed from the Admin Panel,
            making the website completely dynamic.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((category) => (

            <div
              key={category._id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mb-6">
                📂
              </div>

              <h3 className="text-2xl font-bold">
                {category.name}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {category.description ||
                  "This category contains CMS-managed pages and content."}
              </p>

              <button className="mt-8 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition">
                Explore Category →
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Categories;