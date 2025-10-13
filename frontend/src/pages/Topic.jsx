import React, { useEffect } from "react";
import { useGenerateVideo } from "../querys/topicsQuery";
import { useParams } from "react-router-dom";

const Topic = () => {
  const { id } = useParams();
  const generateVideoMutation = useGenerateVideo();

  useEffect(() => {
    if (id) generateVideoMutation.mutate(id);
  }, [id]);

  const { isLoading, isError, data } = generateVideoMutation;

  if (isLoading) return <p>Generating videos...</p>;
  if (isError) return <p>Something went wrong!</p>;

  // Helper function to get video ID from URL
  const getVideoId = (url) => {
    const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  };

  return (
    <div>
      {data && <h2>{data.message}</h2>}

      {/* Existing videos */}
      {data?.videos && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {data.videos.map((video, i) => {
            const videoId = getVideoId(video.url);
            if (!videoId) return null;
            return (
              <div key={i} style={{ width: "300px" }}>
                <iframe
                  width="300"
                  height="170"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <p>
                  {video.title} ({video.channel})
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Newly generated videos */}
      {data?.generatedVideos && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {data.generatedVideos.map((video, i) => {
            const videoId = getVideoId(video.url);
            if (!videoId) return null;
            return (
              <div key={i} style={{ width: "300px" }}>
                <iframe
                  width="300"
                  height="170"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <p>
                  {video.title} ({video.channel})
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Topic;
