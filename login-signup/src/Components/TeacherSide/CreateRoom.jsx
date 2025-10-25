import React, { useState } from 'react';
import './CreateRoom.css';

const CreateRoom = () => {
  const [roomName, setRoomName] = useState('');
  const [topic, setTopic] = useState('');
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ roomName, topic, file });
    // TODO: Handle form submission logic (e.g., send to backend)
  };

  return (
    <div className="create-room-container">
      <div className="create-room-card">
        <h2>Create a New Room</h2>
        <p className="subtitle">Fill in the details below to create a new virtual classroom.</p>

        <form onSubmit={handleSubmit}>
          <label>Room Name</label>
          <input
            type="text"
            placeholder="e.g., Grade 10 - Physics"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            required
          />

          <label>Topic</label>
          <input
            type="text"
            placeholder="e.g., Kinematics"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />

          <label>Upload Documents (Optional)</label>
          <div className="upload-box">
            <input
              type="file"
              id="fileUpload"
              onChange={handleFileChange}
              accept=".png,.jpg,.jpeg,.pdf"
            />
            <label htmlFor="fileUpload" className="upload-label">
              {file ? (
                <span>{file.name}</span>
              ) : (
                <>
                  <strong>Upload a file</strong> or drag and drop
                  <div className="upload-hint">PNG, JPG, PDF up to 10MB</div>
                </>
              )}
            </label>
          </div>

          <button type="submit" className="create-room-btn">
            Create Room
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRoom;
