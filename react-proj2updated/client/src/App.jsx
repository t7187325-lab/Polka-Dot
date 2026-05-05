import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from './pages/LogSign/Register';
import CompleteProfile from './pages/LogSign/CompleteProfile';
import Home from './pages/home/Home';
import { UserProvider } from './context/UserContext';
import Login from './pages/LogSign/Login';
import './App.css'
import Todos from "./components/Todos"
import Posts from "./components/Posts"
import Albums from "./components/Albums"
import Photos from "./components/Photos"
import Comments from "./components/Comments"

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/complete-profile" element={<CompleteProfile />} />
          <Route path="/home" element={<Home />} />
          <Route path="/home/todos" element={<Todos />} />
          <Route path="/home/posts" element={<Posts />} />
          <Route path="/home/albums" element={<Albums />} />
          <Route path="/home/albums/:albumId" element={<Photos />} />
          <Route path="/home/comments" element={<Comments />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App
