import { useEffect, useState } from "react";
import API from "../services/api.js"

const Contact = () => {
  const [page, setPage] = useState(null);

  useEffect(() => {
    fetchContactPage();
  }, []);

  const fetchContactPage = async () => {
    try {
      const res = await API.get("/pages/contact");
      setPage(res.data.page);
    } catch (error) {
      console.error(error);
    }
  };

  if (!page) {
    return (
      <div className="text-center py-20 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-10">
          {page.title}
        </h1>

        <div className="bg-white shadow-lg rounded-xl p-10 space-y-8">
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
                    className="text-gray-700 text-lg leading-8"
                  >
                    {block.content}
                  </p>
                );

              case "list":
                return (
                  <ul
                    key={block._id}
                    className="list-disc pl-6 space-y-2 text-gray-700"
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
      </div>
    </div>
  );
};

export default Contact;