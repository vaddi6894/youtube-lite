import React from "react";
import "./VideoCard.css";

const VideoCard = ({ video, onClick }) => {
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
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  return (
    <div className="video-card" onClick={() => onClick(video)}>
      <div className="video-thumbnail">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="thumbnail-image"
        />
        <div className="play-overlay">
          <span className="play-icon">▶</span>
        </div>
      </div>
      <div className="video-info">
        <h3 className="video-title" title={video.title}>
          {video.title}
        </h3>
        <p className="video-channel">{video.channelTitle}</p>
        <div className="video-meta">
          {video.viewCount && (
            <span className="video-views">
              {formatViewCount(video.viewCount)}
            </span>
          )}
          <span className="video-date">{formatDate(video.publishedAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
