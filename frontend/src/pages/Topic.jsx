import React, { useEffect } from "react";
import { useGenerateVideo } from "../querys/topicsQuery";
import { useParams } from "react-router-dom";

const Topic = () => {
  const { id } = useParams();
  const generateVideoMutation = useGenerateVideo();

  // Trigger video generation when component mounts
  useEffect(() => {
    if (id) generateVideoMutation.mutate({ topicId: id });
  }, [id, mutate]);

  if (isLoading) return <p>Generating videos...</p>;
  if (isError) return <p>Something went wrong!</p>;

  return (
    <div>
      {data && <h2>{data.message}</h2>}

      {/* Existing videos */}
      {data?.videos && (
        <ul>
          {data.videos.map((video, i) => (
            <li key={i}>{video}</li>
          ))}
        </ul>
      )}

      {/* Newly generated videos */}
      {data?.generatedVideos && (
        <ul>
          {data.generatedVideos.map((video, i) => (
            <li key={i}>{video}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Topic;
