import { useRef } from 'react';
import '../styles/UploadModal.css';

function UploadModal({ onClose, onUpload }) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <h2>Upload Video or Image</h2>
        
        <div className="upload-area">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*,image/*"
            onChange={handleFileSelect}
            className="file-input"
          />
          
          <button className="upload-button" onClick={handleButtonClick}>
            <span className="upload-icon">📁</span>
            <span>Select from Images and Videos</span>
          </button>
        </div>

        <p className="upload-info">
          Choose a video or image from your device to upload
        </p>
      </div>
    </div>
  );
}

export default UploadModal;
