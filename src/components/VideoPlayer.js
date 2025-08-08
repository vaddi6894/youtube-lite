import React from "react";
import "./VideoPlayer.css";

const VideoPlayer = ({ video, onClose }) => {
  const formatViewCount = (count) => {
    if (!count) return "0 views";

    const num = parseInt(count);
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M views`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K views`;
    }
    return `${num} views`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (!video) return null;

  return (
    <div className="video-player-overlay" onClick={onClose}>
      <div className="video-player-modal" onClick={(e) => e.stopPropagation()}>
        <div className="video-player-header">
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="video-player-content">
          <div className="video-iframe-container">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="video-iframe"
            ></iframe>
          </div>

          <div className="video-details">
            <h1 className="video-title">{video.title}</h1>

            <div className="video-stats">
              <span className="video-views">
                {video.viewCount ? formatViewCount(video.viewCount) : "0 views"}
              </span>
              <span className="video-date">
                {formatDate(video.publishedAt)}
              </span>
            </div>

            <div className="video-channel">
              <h3>{video.channelTitle}</h3>
            </div>

            <div className="video-description">
              <p>{video.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
