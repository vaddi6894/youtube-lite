import axios from "axios";

const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

// Search videos by keyword
export const searchVideos = async (query, maxResults = 20) => {
  try {
    const response = await axios.get(`${BASE_URL}/search`, {
      params: {
        part: "snippet",
        maxResults,
        q: query,
        type: "video",
        key: API_KEY,
      },
    });

    return response.data.items.map((item) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
    }));
  } catch (error) {
    console.error("Error searching videos:", error);
    throw new Error("Failed to search videos");
  }
};

// Get video details by ID
export const getVideoDetails = async (videoId) => {
  try {
    const response = await axios.get(`${BASE_URL}/videos`, {
      params: {
        part: "snippet,statistics",
        id: videoId,
        key: API_KEY,
      },
    });

    if (response.data.items.length === 0) {
      throw new Error("Video not found");
    }

    const video = response.data.items[0];
    return {
      id: video.id,
      title: video.snippet.title,
      description: video.snippet.description,
      thumbnail: video.snippet.thumbnails.high.url,
      channelTitle: video.snippet.channelTitle,
      publishedAt: video.snippet.publishedAt,
      viewCount: video.statistics.viewCount,
      likeCount: video.statistics.likeCount,
    };
  } catch (error) {
    console.error("Error getting video details:", error);
    throw new Error("Failed to get video details");
  }
};

// Get trending videos
export const getTrendingVideos = async (maxResults = 20) => {
  try {
    const response = await axios.get(`${BASE_URL}/videos`, {
      params: {
        part: "snippet,statistics",
        chart: "mostPopular",
        maxResults,
        key: API_KEY,
      },
    });

    return response.data.items.map((item) => ({
      id: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium.url,
      channelTitle: item.snippet.channelTitle,
      publishedAt: item.snippet.publishedAt,
      viewCount: item.statistics.viewCount,
    }));
  } catch (error) {
    console.error("Error getting trending videos:", error);
    throw new Error("Failed to get trending videos");
  }
};
