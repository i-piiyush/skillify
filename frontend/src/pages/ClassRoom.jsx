import React from "react";
import { useGetRoadmap } from "../querys/roadmapQuery";
import { useNavigate } from "react-router-dom";

const ClassRoom = () => {
  const { data, isLoading } = useGetRoadmap();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <div className="text-gray-600">Loading roadmap...</div>
        </div>
      </div>
    );
  }

  const handleCardClick = (card) => {
    if (!card.isLocked) {
      navigate(`/classroom/${card._id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Learning Path
          </h1>
          <p className="text-gray-600 text-lg">
            Master blockchain technology through our comprehensive curriculum
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.map((card) => (
            <div
              key={card._id}
              onClick={() => handleCardClick(card)}
              className={
                "relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer " +
                (card.isLocked
                  ? "bg-gray-100 border-gray-200 cursor-not-allowed opacity-75"
                  : "bg-white border-gray-200 hover:shadow-2xl hover:border-green-300 hover:scale-105 shadow-sm")
              }
            >
              {/* Lock Icon */}
              {card.isLocked && (
                <div className="absolute top-5 right-5">
                  <svg
                    className="w-6 h-6 text-gray-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}

              {/* Position Badge */}
              <div
                className={
                  "inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold mb-4 border-2 " +
                  (card.isLocked
                    ? "bg-gray-200 text-gray-500 border-gray-300"
                    : card.isCompleted
                    ? "bg-green-500 text-white border-green-600"
                    : "bg-white text-green-600 border-green-500")
                }
              >
                {card.position}
              </div>

              {/* Title */}
              <h2
                className={
                  "text-xl font-semibold mb-4 leading-tight " +
                  (card.isLocked ? "text-gray-500" : "text-gray-900")
                }
              >
                {card.title}
              </h2>

              {/* Topics as Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {card.topics?.map((topic, index) => (
                  <span
                    key={index}
                    className={
                      "px-3 py-1.5 rounded-full text-xs font-medium border " +
                      (card.isLocked
                        ? "bg-gray-100 text-gray-500 border-gray-300"
                        : "bg-green-50 text-green-700 border-green-200")
                    }
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {/* Progress/Status */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span
                  className={
                    "text-sm font-medium " +
                    (card.isLocked
                      ? "text-gray-400"
                      : card.isCompleted
                      ? "text-green-600"
                      : "text-green-500")
                  }
                >
                  {card.isLocked
                    ? "🔒 Locked"
                    : card.isCompleted
                    ? "✅ Completed"
                    : "🟢 Available"}
                </span>

                {!card.isLocked && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <span className="text-sm font-medium">Start</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Progress Bar for Completed Items */}
              {card.isCompleted && !card.isLocked && (
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!data?.length && !isLoading && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No courses available
            </h3>
            <p className="text-gray-600">
              Check back later for new learning materials
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassRoom;
