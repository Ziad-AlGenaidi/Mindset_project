import React from "react";
import "./TeacherDashboard.css";
import { Link } from "react-router-dom";

function TeacherDashboard() {
  const rooms = [
    { name: "Math 1", code: "MTH101", students: 35, documents: 2 },
    { name: "ODE", code: "ACM305", students: 10, documents: 5 },
    { name: "Datatstructure", code: "CSS204", students: 28, documents: 3 },
  ];

  return (
    <div className="teacher-dashboard">
      {/* Sticky Navbar */}
      <nav className="teacher-navbar">
        <div className="teacher-navbar-left">
          <h2>Teacher Dashboard</h2>
        </div>
        <div className="teacher-navbar-right">
          <span>Welcome, Dr. Samir Elsagher</span>
          <button className="teacher-logout-btn"><Link to="/Login">Logout</Link></button>
        </div>
      </nav>

      {/* Content */}
      <div className="teacher-content">
        <div className="teacher-header">
          <h3>My Rooms</h3>
          <button className="teacher-create-btn"><Link to="/CreateRoom">+ Create New Room</Link></button>
        </div>

        <div className="teacher-rooms">
          {rooms.map((room, index) => (
            <div className="teacher-room-card" key={index}>
              <h4>{room.name}</h4>
              <p className="teacher-code">{room.code}</p>
              <p>{room.students} Students</p>
              <p>{room.documents} Documents</p>
              <button className="teacher-analytics-btn">View Analytics</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
