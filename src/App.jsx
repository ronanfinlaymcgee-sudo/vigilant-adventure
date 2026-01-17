import './App.css';

function App() {
  const [videos, setVideos] = useState([]);
  const [showUpload, setShowUpload] = useState(false);

  const handleUpload = (file) => {
    const url = URL.createObjectURL(file);
    const newVideo = {
      id: Date.now(),
      url,
      type: file.type.startsWith('image') ? 'image' : 'video',
      likes: Math.floor(Math.random() * 100000),
      comments: Math.floor(Math.random() * 10000),
      shares: Math.floor(Math.random() * 5000),
    };
    setVideos([newVideo, ...videos]);
    setShowUpload(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src="Octocat.png" className="App-logo" alt="logo" />
        <p>
          GitHub Codespaces <span className="heart">♥️</span> React
        </p>
        <p className="small">
          Edit <code>src/App.jsx</code> and save to reload.
        </p>
        <p>
          <a
          social media platform
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn React
          </a>
        </p>
      </header>
    </div>
  );
}

export default App;
