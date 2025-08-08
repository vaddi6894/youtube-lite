import React from "react";
import VideoCard from "./VideoCard";
import "./VideoList.css";

const VideoList = ({ videos, onVideoClick, isLoading }) => {
  if (isLoading) {
    return (
      <div className="video-list-container">
        <div className="video-grid">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="video-card-skeleton">
              <div className="skeleton-thumbnail"></div>
              <div className="skeleton-content">
                <div className="skeleton-title"></div>
                <div className="skeleton-channel"></div>
                <div className="skeleton-meta"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon">🔍</div>
        <h3>No videos found</h3>
        <p>
          Try searching for something else or check your internet connection.
        </p>
      </div>
    );
  }

  return (
    <div className="video-list-container">
      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} onClick={onVideoClick} />
        ))}
      </div>
    </div>
  );
};

export default VideoList;
