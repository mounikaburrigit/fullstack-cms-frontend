import { useEffect, useState } from "react";
import API from "../services/api.js"

const About = () => {
  const [page, setPage] = useState(null);

  useEffect(() => {
    fetchAboutPage();
  }, []);

  const fetchAboutPage = async () => {
    try {
      const res = await API.get("/pages/about");
      setPage(res.data.page);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-6">
        {page ? (
          <>
            <h1 className="text-5xl font-bold text-center text-gray-800 mb-10">
              {page.title}
            </h1>

            <div className="bg-white rounded-xl shadow-lg p-10 space-y-8">
              {page.blocks.map((block) => {
                switch (block.type) {
                  case "heading":
                    return (
                      <h2
                        key={block._id}
                        className="text-3xl font-bold text-blue-600"
                      >
                        {block.content}
                      </h2>
                    );

                  case "paragraph":
                    return (
                      <p
                        key={block._id}
                        className="text-lg text-gray-700 leading-8"
                      >
                        {block.content}
                      </p>
                    );

                  case "list":
                    return (
                      <ul
                        key={block._id}
                        className="list-disc pl-6 text-gray-700 space-y-2"
                      >
                        {block.content.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    );

                  default:
                    return null;
                }
              })}
            </div>
          </>
        ) : (
          <div className="text-center text-gray-500 text-xl">
            Loading...
          </div>
        )}
      </div>
    </div>
  );
};

export default About;