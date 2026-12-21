import React, { useCallback, useState } from 'react';
import '../styles/UploadArea.css';

const UploadArea = ({ type, onFileUpload, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  }, [onFileUpload]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <div 
      className={`upload-area ${isDragging ? 'dragging' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      {isLoading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Verifying certificate...</p>
        </div>
      ) : (
        <>
          <div className="upload-icon">
            {type === 'legacy' ? '📄' : '📱'}
          </div>
          <h3>
            {type === 'legacy' 
              ? 'Drag & Drop your certificate here' 
              : 'Drag & Drop your QR code or image here'}
          </h3>
          <p>or</p>
          <input 
            type="file" 
            id="certificateUpload" 
            accept={type === 'legacy' ? 'image/*' : 'image/*'}
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <button 
            className="btn btn-outline" 
            onClick={() => document.getElementById('certificateUpload').click()}
          >
            {type === 'legacy' ? 'Browse Files' : 'Upload QR Code'}
          </button>
          <p className="file-types">
            {type === 'legacy' 
              ? 'Supports JPG, PNG, PDF (max 5MB)'
              : 'Supports JPG, PNG (max 5MB)'}
          </p>
        </>
      )}
    </div>
  );
};

export default UploadArea;
