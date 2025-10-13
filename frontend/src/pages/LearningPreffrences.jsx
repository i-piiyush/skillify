import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ring } from "@uiball/loaders";
import {
  Navigate,
  UNSAFE_ErrorResponseImpl,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUpdateUserWithRoadmapMutation, useUser } from "../querys/authQuery";
import { useCreateRoadmapMutation } from "../querys/roadmapQuery";

const stepVariants = {
  initial: { x: 300, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -300, opacity: 0 },
};

const LearningPreferences = () => {
  const navigate = useNavigate();
  const { data: user, isLoading, isError } = useUser();
  // console.log(user);
  const userMutation = useUpdateUserWithRoadmapMutation();

  const roadmapMutaion = useCreateRoadmapMutation();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    language: "",
    domains: [],
    level: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onNext = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep((prev) => prev + 1);
  };

  const onSubmit = async () => {
    setIsSubmitting(true);

    const data = {
      language: formData.language,
      domain: formData.domains[0], // ✅ ek hi domain bhejna hai
      level: formData.level,
    };

    userMutation.mutate(data, {
      onSuccess: () => {
        // ✅ Ab jab user update ho gaya, roadmap create karte hain
        roadmapMutaion.mutate({}, {
          onSuccess: () => {
            setIsSubmitting(false);
            navigate("/classroom"); // ✅ redirect after success
          },
          onError: (error) => {
            console.error("Error creating roadmap:", error);
            setIsSubmitting(false);
          },
        });
      },
      onError: (error) => {
        console.error("Error updating user:", error);
        setIsSubmitting(false);
      },
    });
  };

  const handleLanguageSelect = (language) => {
    setFormData((prev) => ({ ...prev, language }));
    setStep(2);
  };

  const handleDomainSelect = (domain) => {
    setFormData((prev) => ({
      ...prev,
      domains: prev.domains.includes(domain)
        ? prev.domains.filter((d) => d !== domain)
        : [...prev.domains, domain],
    }));
  };

  const handleLevelSelect = (level) => {
    setFormData((prev) => ({ ...prev, level }));
  };

  const getStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <h1 className="sm:text-[4rem] text-[2.2rem] leading-10 sm:leading-16 scale-x-95 text-center sm:mt-18 mt-14 font-bold tracking-tight">
              What's your preferred <br /> learning language?
            </h1>
            <form className="gap-4 mt-6 sm:mt-8 flex items-center justify-center">
              <button
                type="button"
                onClick={() => handleLanguageSelect("English")}
                className="px-8 font-md py-2 bg-green-400 text-neutral-100 border-2 border-green-400 rounded-2xl active:scale-95 hover:bg-green-500 transition-all"
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageSelect("Hindi")}
                className="px-10 font-md py-2 bg-green-100 text-black border-2 border-green-500 rounded-2xl active:scale-95 hover:bg-green-200 transition-all"
              >
                हिंदी
              </button>
            </form>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <h1 className="sm:text-[4rem] text-[2.2rem] leading-10 sm:leading-16 scale-x-95 text-center sm:mt-18 mt-14 font-bold tracking-tight">
              Which Domain sparks <br /> yours curiosity?
            </h1>
            <div className="flex sm:max-w-[80%] mx-auto flex-wrap gap-3 mt-6 justify-center">
              {[
                "Artificial Intelligence",
                "Machine Learning",
                "Data Science & Analytics",
                "Cybersecurity",
                "Web Dev.",
                "App Dev.",
                "Blockchain & Cryptography",
                "Operating Systems & System Programming",
                "Cloud Computing",
                "Database Management System",
              ].map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => handleDomainSelect(domain)}
                  className={`active:scale-95 border border-black px-4 py-1.5 rounded-full font-medium text-sm transition-all ${
                    formData.domains.includes(domain)
                      ? getDomainColor(domain, true)
                      : getDomainColor(domain, false)
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        const levels = [
          {
            id: "beginner",
            title: "beginner",
            desc: "New to coding, learning the basics",
          },
          {
            id: "intermediate",
            title: "intermediate",
            desc: "Practicing coding, solving challenges daily.",
          },
          {
            id: "expert",
            title: "expert",
            desc: "Skilled, confident, but wanted to be more efficient",
          },
        ];

        return (
          <div className="text-center w-full">
            <h1 className="sm:text-[4rem] text-[2.2rem] leading-10 sm:leading-[4rem] scale-x-95 text-center sm:mt-18 mt-14 font-bold tracking-tight">
              How far are you <br /> in coding?
            </h1>
            <div className="grid sm:grid-cols-3 grid-cols-1 w-full max-w-5xl gap-6 p-6 mx-auto">
              {levels.map((level) => {
                const isSelected = formData.level === level.id;
                return (
                  <div
                    key={level.id}
                    onClick={() => handleLevelSelect(level.id)}
                    className={`flex flex-col justify-between rounded-xl p-6 shadow-md cursor-pointer transition-all duration-300 border-2 
                        ${
                          isSelected
                            ? "bg-green-400 text-white border-transparent scale-105"
                            : "border-green-400 text-black hover:border-black"
                        }`}
                  >
                    <div>
                      <h2 className="text-2xl font-semibold mb-2">
                        {level.title}
                      </h2>
                      <p className="text-sm font-normal">{level.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Helper function for domain colors
  const getDomainColor = (domain, isSelected) => {
    const baseColors = {
      "Artificial Intelligence": "bg-pink-200 text-pink-800 hover:bg-pink-300",
      "Machine Learning": "bg-green-200 text-green-800 hover:bg-green-300",
      "Data Science & Analytics": "bg-blue-200 text-blue-800 hover:bg-blue-300",
      Cybersecurity: "bg-red-200 text-red-800 hover:bg-red-300",
      "Web Dev.": "bg-yellow-200 text-yellow-800 hover:bg-yellow-300",
      "App Dev.": "bg-orange-200 text-orange-800 hover:bg-orange-300",
      "Blockchain & Cryptography":
        "bg-gray-200 text-gray-800 hover:bg-gray-300",
      "Operating Systems & System Programming":
        "bg-indigo-200 text-indigo-800 hover:bg-indigo-300",
      "Cloud Computing": "bg-teal-200 text-teal-800 hover:bg-teal-300",
      "Database Management System":
        "bg-rose-200 text-rose-800 hover:bg-rose-300",
    };

    const selectedColors = {
      "Artificial Intelligence": "bg-pink-500 text-white border-pink-600",
      "Machine Learning": "bg-green-500 text-white border-green-600",
      "Data Science & Analytics": "bg-blue-500 text-white border-blue-600",
      Cybersecurity: "bg-red-500 text-white border-red-600",
      "Web Dev.": "bg-yellow-500 text-white border-yellow-600",
      "App Dev.": "bg-orange-500 text-white border-orange-600",
      "Blockchain & Cryptography": "bg-gray-500 text-white border-gray-600",
      "Operating Systems & System Programming":
        "bg-indigo-500 text-white border-indigo-600",
      "Cloud Computing": "bg-teal-500 text-white border-teal-600",
      "Database Management System": "bg-rose-500 text-white border-rose-600",
    };

    return isSelected ? selectedColors[domain] : baseColors[domain];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 3) {
      onSubmit();
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.language !== "";
      case 2:
        return formData.domains.length > 0;
      case 3:
        return formData.level !== "";
      default:
        return false;
    }
  };

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/google");
    }
  }, [isLoading, user, navigate]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-tr from-white via-green-200 flex-col flex sm:justify-center items-center px-4 relative">
      {/* Progress Bar */}
      {/* <h2>Welcome, {user?.name}</h2>
      <p>{user?.email}</p> */}
      <div className="w-full max-w-md mb-4">
        <h3 className="text-center mb-2 sm:mt-0 mt-10">Step {step} out of 3</h3>
        <div className="w-52 mx-auto p-2 relative rounded-xl bg-green-100 border border-neutral-500">
          <motion.span
            className="absolute top-0 left-0 rounded-xl bg-green-400 h-full"
            initial={{ width: 0 }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            {getStepContent()}
          </motion.div>
        </AnimatePresence>

        {(userMutation.isLoading || roadmapMutaion.isLoading) && (
          <div className="w-full flex justify-center mt-8">
            <Ring
              size={32}
              speed={1}
              stroke="2"
              strokeLength="0.25"
              bgOpacity="0.1"
              color="green"
            />
          </div>
        )}
        <div className="w-full flex justify-center mt-8 gap-4">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((prev) => prev - 1)}
              className="px-6 py-2 bg-gray-400 text-white rounded-2xl hover:bg-gray-500 transition-all active:scale-95"
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={
              !isStepValid() ||
              isSubmitting ||
              userMutation.isLoading ||
              roadmapMutaion.isLoading
            }
            className="px-6 py-2 bg-green-400 text-white rounded-2xl hover:bg-green-500 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ||
            userMutation.isLoading ||
            roadmapMutaion.isLoading ? (
              <Ring
                size={20}
                speed={0.8}
                stroke="1"
                strokeLength="0.25"
                bgOpacity="0.1"
                color="white"
              />
            ) : step === 3 ? (
              "Submit"
            ) : (
              "Next"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LearningPreferences;
