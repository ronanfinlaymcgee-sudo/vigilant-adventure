import { useRef, useEffect } from 'react';
import '../styles/VideoCard.css';

function VideoCard({ video, isActive }) {
  const videoRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      if (video.type === 'video' && videoRef.current) {
        videoRef.current.play().catch(err => console.log('Autoplay prevented:', err));
      }
    } else {
      if (video.type === 'video' && videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isActive, video.type]);

  return (
    <div className="video-card">
      {video.type === 'video' ? (
        <video
          ref={videoRef}
          className="video-media"
          loop
          muted
        >
          <source src={video.url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <img
          ref={imageRef}
          src={video.url}
          alt="Post"
          className="video-media"
        />
      )}

      <div className="video-overlay">
        <div className="video-info">
          <p className="username">{video.username}</p>
          <p className="description">{video.description}</p>
        </div>

        <div className="video-actions">
          <div className="action">
            <span className="icon">❤️</span>
            <span className="count">{(video.likes / 1000).toFixed(1)}K</span>
          </div>
          <div className="action">
            <span className="icon">💬</span>
            <span className="count">{(video.comments / 1000).toFixed(1)}K</span>
          </div>
          <div className="action">
            <span className="icon">↗️</span>
            <span className="count">{(video.shares / 1000).toFixed(1)}K</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
