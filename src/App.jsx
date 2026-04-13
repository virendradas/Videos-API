import React, { useEffect, useState } from "react";

export default function App() {

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVideos = async () => {
    try {

      const res = await fetch(
        import.meta.env.VITE_API_URL
      );

      const data = await res.json();

      // console.log(data);

      setVideos(data.data.data);

      setLoading(false);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      <h1 className="text-2xl font-bold mb-5 text-center">
        YouTube Videos
      </h1>


      {loading ? (
        <p className="text-center text-lg">
          Loading videos...
        </p>
      ) : (


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

          {videos.map((video, index) => (

            <div
              key={index}
              className="bg-white rounded shadow hover:shadow-lg transition duration-300"
            >

              <img
                src={video.items.snippet.thumbnails.high.url}
                alt="thumbnail"
                className="w-full h-48 object-cover rounded-t"
              />

              <div className="p-3">
                <h2 className="font-semibold text-sm mb-2 line-clamp-2">
                  {video.items.snippet.title}
                </h2>

                <p className="text-gray-600 text-xs">
                  {video.items.snippet.channelTitle}
                </p>

                <p className="text-gray-500 text-xs mt-1">
                  {video.items.statistics?.viewCount} views
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}