import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import VideoList from "./components/VideoList";
import VideoPlayer from "./components/VideoPlayer";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import {
  searchVideos,
  getVideoDetails,
  getTrendingVideos,
} from "./utils/youtube";
import "./App.css";

function App() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Load trending videos on initial load
  useEffect(() => {
    loadTrendingVideos();
  }, []);

  const loadTrendingVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      const trendingVideos = await getTrendingVideos();
      setVideos(trendingVideos);
    } catch (err) {
      setError(
        "Failed to load trending videos. Please check your API key and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadTrendingVideos();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSearchQuery(query);
      const searchResults = await searchVideos(query);
      setVideos(searchResults);
    } catch (err) {
      setError(
        "Failed to search videos. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVideoClick = async (video) => {
    try {
      setLoading(true);
      // Get detailed video information including view count
      const videoDetails = await getVideoDetails(video.id);
      setSelectedVideo(videoDetails);
    } catch (err) {
      setError("Failed to load video details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
  };

  const handleRetry = () => {
    setError(null);
    if (searchQuery) {
      handleSearch(searchQuery);
    } else {
      loadTrendingVideos();
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">
            <span className="youtube-icon">📺</span>
            YouTube Lite
          </h1>
          <p className="app-subtitle">Search and watch YouTube videos</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <SearchBar onSearch={handleSearch} isLoading={loading} />

          {error ? (
            <ErrorMessage message={error} onRetry={handleRetry} />
          ) : (
            <VideoList
              videos={videos}
              onVideoClick={handleVideoClick}
              isLoading={loading}
            />
          )}
        </div>
      </main>

      {selectedVideo && (
        <VideoPlayer video={selectedVideo} onClose={handleCloseVideo} />
      )}

      {loading && !videos.length && (
        <div className="full-screen-loader">
          <Loader size="large" />
        </div>
      )}
    </div>
  );
}

export default App;
