import { useEffect, useState } from "react";
import API from "../services/api";

const MediaGallery = () => {
  const [media, setMedia] = useState([]);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const res = await API.get("/media");
      setMedia(res.data.media);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="bg-zinc-950 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-white">
            Media Gallery
          </h2>

          <p className="text-gray-400 mt-4">
            Images uploaded through the CMS.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {media.map((item) => (
            <div
              key={item._id}
              className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
            >
              <img
                src={`http://localhost:5000/${item.path}`}
                alt={item.filename}
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h3 className="text-white font-semibold truncate">
                  {item.filename}
                </h3>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default MediaGallery;