import React from "react";
import "./Rooms.css";

const Rooms = () => {
  const rooms = [
    {
      id: 1,
      image: "https://i.imgur.com/WjK0g4n.png",
      title: "Math 101 Study Group",
      description:
        "Join other students to discuss and solve problems in Math 101. Led by Sarah Chen.",
      host: "Sarah Chen",
      number: "Room 1",
    },
    {
      id: 2,
      image: "https://i.imgur.com/wY9oUeD.png",
      title: "History 202 Discussion",
      description:
        "A space for discussing lectures and readings for History 202. Facilitated by David Lee.",
      number: "Room 2",
    },
    {
      id: 3,
      image: "https://i.imgur.com/FNspkS5.png",
      title: "English Literature 301",
      description:
        "Share your interpretations and insights on classic literature. Hosted by Emily Carter.",
      number: "Room 3",
    },
    {
      id: 4,
      image: "https://i.imgur.com/5r7Uozm.png",
      title: "Physics 101 Help",
      description:
        "Get help with physics concepts and problem-solving. Mentored by Alex Johnson.",
      number: "Room 4",
    },
    {
      id: 5,
      image: "https://i.imgur.com/ZIkRplk.png",
      title: "Chemistry 201 Lab Prep",
      description:
        "Prepare for upcoming chemistry labs and review experiments. Organized by Maria Rodriguez.",
      number: "Room 5",
    },
  ];

  return (
    <div className="rooms-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">Student Dashboard</div>
        <ul className="navbar-links">
          <li><a href="#">Home</a></li>
          <li><a href="#" className="active">Rooms</a></li>
          <li><a href="#">Schedule</a></li>
          <li><a href="#">Resources</a></li>
        </ul>
        <div className="navbar-profile">
          <img
            src="https://via.placeholder.com/32"
            alt="Profile"
            className="profile-img"
          />
        </div>
      </nav>

      {/* Main content */}
      <main className="rooms-container">
        <h1 className="rooms-title">Rooms</h1>
        <p className="rooms-subtitle">
          Explore available rooms and join a study session.
        </p>

        {/* Search */}
        <div className="search-bar">
          <input type="text" placeholder="Search for rooms" />
        </div>

        {/* Rooms Grid */}
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.id}>
              <img src={room.image} alt={room.title} className="room-image" />
              <div className="room-info">
                <p className="room-number">{room.number}</p>
                <h2 className="room-title">{room.title}</h2>
                <p className="room-description">{room.description}</p>
                <button className="join-button">Join</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Rooms;
