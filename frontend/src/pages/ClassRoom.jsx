import React from "react";
import { useGetRoadmap } from "../querys/roadmapQuery";

const ClassRoom = () => {
  const { data, isLoading } = useGetRoadmap();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  console.log(data);

  return <div>Classroom</div>;
};

export default ClassRoom;
