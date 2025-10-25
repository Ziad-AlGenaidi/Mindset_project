import { Route, Routes, Link} from "react-router-dom";
import logo from './logo.svg';
import './App.css';
import Signup from './Components/LoginSignup/Signup';
import Login from './Components/LoginSignup/Login';
import TeacherDashboard from './Components/TeacherSide/TeacherDashboard';
import CreateRoom from "./Components/TeacherSide/CreateRoom";
import Rooms from "./Components/StudentSide/Rooms";
import Room from "./Components/StudentSide/Room";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Dashboard" element={<TeacherDashboard />} />
        <Route path="/CreateRoom" element={<CreateRoom />} />
        <Route path="/Rooms" element={<Rooms />} />
        <Route path="/Room" element={<Room />} />
      </Routes>
    </div>
  );
}

export default App;
