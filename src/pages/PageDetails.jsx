import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

const PageDetails = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);

  useEffect(() => {
    fetchPage();
  }, [slug]);

  const fetchPage = async () => {
    try {
      const res = await API.get(`/pages/${slug}`);
      setPage(res.data.page);
    } catch (error) {
      console.log(error);
    }
  };

  if (!page) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <section className="bg-black text-white min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-5xl font-bold mb-10">
          {page.title}
        </h1>

        {page.blocks.map((block, index) => {

          switch (block.type) {

            case "heading":
              return (
                <h2
                  key={index}
                  className="text-3xl font-bold mt-10 mb-5"
                >
                  {block.content}
                </h2>
              );

            case "paragraph":
              return (
                <p
                  key={index}
                  className="text-gray-300 leading-9 text-lg mb-6"
                >
                  {block.content}
                </p>
              );

            case "list":
              return (
                <ul
                  key={index}
                  className="list-disc ml-8 text-gray-300 mb-6"
                >
                  {block.content.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );

            case "image":
              return (
                <img
                  key={index}
                  src={block.content}
                  alt=""
                  className="rounded-xl my-8 w-full"
                />
              );

            default:
              return null;
          }

        })}

      </div>
    </section>
  );
};

export default PageDetails;