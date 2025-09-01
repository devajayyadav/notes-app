import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SignUp from "./page/SignUP";
import SignIn from "./page/Sign in";
import Dashboard from "./page/Dashnoard";

const App: React.FC = () => {
  return (
    <Router>
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/">Singin</Link>
        <Link to="/SignUp">About</Link>
        <Link to="/Dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<SignIn />} />       
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
