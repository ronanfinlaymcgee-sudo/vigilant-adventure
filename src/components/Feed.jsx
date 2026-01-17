import { useRef, useEffect, useState } from 'react';
import VideoCard from './VideoCard';
import '../styles/Feed.css';

function Feed({ videos }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const feedContainerRef = useRef(null);
  let scrollTimeout;

  const mockVideos = [
    {
      id: 1,
      url: 'https://media.giphy.com/media/l0HlDtDj5gbnJX9bS/giphy.gif',
      type: 'video',
      likes: 234500,
      comments: 12300,
      shares: 4500,
      username: '@user1',
      description: 'Check this out! Amazing video'
    },
    {
      id: 2,
      url: 'https://media.giphy.com/media/gKv2oLk8F2oVi/giphy.gif',
      type: 'video',
      likes: 567800,
      comments: 34200,
      shares: 12300,
      username: '@user2',
      description: 'This is incredible'
    },
    {
      id: 3,
      url: 'https://media.giphy.com/media/l0HlAY9x8FZo0XO1i/giphy.gif',
      type: 'video',
      likes: 123400,
      comments: 5600,
      shares: 2100,
      username: '@user3',
      description: 'Love this content'
    },
    {
      id: 4,
      url: 'https://media.giphy.com/media/g9GWuTvKaB0Tq/giphy.gif',
      type: 'video',
      likes: 789200,
      comments: 45600,
      shares: 23400,
      username: '@user4',
      description: 'Must watch!'
    },
    {
      id: 5,
      url: 'https://media.giphy.com/media/11sBLVxNwBiqQc/giphy.gif',
      type: 'video',
      likes: 456700,
      comments: 23100,
      shares: 11200,
      username: '@user5',
      description: 'Fire content'
    },
  ];

  const allVideos = [...videos, ...mockVideos];

  const handleScroll = () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
      if (feedContainerRef.current) {
        const container = feedContainerRef.current;
        const scrollTop = container.scrollTop;
        const containerHeight = container.clientHeight;
        const newIndex = Math.round(scrollTop / containerHeight);
        setActiveIndex(Math.min(newIndex, allVideos.length - 1));
      }
    }, 50);
  };

  useEffect(() => {
    const container = feedContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => {
        container.removeEventListener('scroll', handleScroll);
        if (scrollTimeout) clearTimeout(scrollTimeout);
      };
    }
  }, [allVideos.length]);

  return (
    <div className="feed-container" ref={feedContainerRef}>
      {allVideos.length > 0 ? (
        allVideos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={index === activeIndex}
          />
        ))
      ) : (
        <div className="empty-feed">
          <p>No videos yet. Upload one to get started!</p>
        </div>
      )}
    </div>
  );
}

export default Feed;
