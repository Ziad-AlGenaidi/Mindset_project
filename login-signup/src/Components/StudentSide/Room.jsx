import React, { useState } from "react";
import "./Room.css";
import { BookOpen, FileText, Monitor, Video } from "lucide-react";


export default function Room() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! I'm here to help you with your courses and study materials." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Thanks for your question! Let me find that for you." },
      ]);
    }, 600);
  };

  return (
    <div className="room-page">
      {/* Top Navigation */}
      <header className="room-navbar">
        <h1 className="room-logo">Student Dashboard</h1>
        <nav className="room-menu">
          <a href="#">Home</a>
          <a href="#" className="room-active">Rooms</a>
          <a href="#">Resources</a>
          <a href="#">Community</a>
        </nav>
        <div className="room-avatar"></div>
      </header>

      {/* Main Content */}
      <main className="room-main">
        {/* Study Resources */}
        <section className="room-resources">
          <h2>Welcome to the Student Room</h2>
          <p>
            Ask questions, get help, and collaborate with peers.
            This is your dedicated space for focused study.
          </p>

          <div className="room-resource-grid">
            <ResourceCard icon={<BookOpen size={24} />} title="Textbooks" />
            <ResourceCard icon={<Monitor size={24} />} title="Presentations" />
            <ResourceCard icon={<FileText size={24} />} title="Documents" />
            <ResourceCard icon={<Video size={24} />} title="Videos" />
          </div>
        </section>

        {/* Chatbot Section */}
        <aside className="room-chatbot">
          <h3>Study Bot</h3>
          <div className="room-chat-window">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`chat-message ${msg.from === "bot" ? "bot" : "user"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="room-chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </aside>
      </main>
    </div>
  );
}

function ResourceCard({ icon, title }) {
  return (
    <div className="resource-card">
      <div className="icon">{icon}</div>
      <p>{title}</p>
    </div>
  );
}
