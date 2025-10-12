const axios = require("axios");
const { generateYoutubeQuery } = require("./ai.service");

const generateVideo = async (topics, language) => {
  const videos = [];

  for (const topic of topics) {
    const queryies = await generateYoutubeQuery(topic, language);
    
    

    if (!queryies || queryies.length === 0) {
      console.log("No queries generated");
    } else {
      const randomQuery = queryies[Math.floor(Math.random() * queryies.length)];
      console.log(randomQuery);
    }
    const query = `${topic} tutorial in ${language}`;
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: query,
          maxResults: 10,
          type: "video",
          key: process.env.YOUTUBE_API_KEY,
          regionCode: language === "hindi" ? "IN" : "US",
        },
      }
    );

    const items = response.data.items;
    const randomVideo = items[Math.floor(Math.random() * items.length)];

    // Push only the randomly selected video
    videos.push({
      topic,
      title: randomVideo.snippet.title,
      channel: randomVideo.snippet.channelTitle,
      thumbnail: randomVideo.snippet.thumbnails.medium.url,
      url: `https://www.youtube.com/watch?v=${randomVideo.id.videoId}`,
    });
  }

  return videos;
};

module.exports = generateVideo;
