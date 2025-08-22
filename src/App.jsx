import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import WelcomeCard from "./components/WelcomeCard.jsx";
import Signup from "./components/Signup.jsx";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<WelcomeCard />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
