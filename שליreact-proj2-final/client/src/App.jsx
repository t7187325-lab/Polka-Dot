import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './pages/LogSign/Login';
import Register from './pages/LogSign/Register';
import CompleteProfile from './pages/LogSign/CompleteProfile';
import Home from './pages/home/Home';
import Todos from "./components/Todos"
import Posts from "./components/Posts"
import Albums from "./components/Albums"
import Photos from "./components/Photos"
import { UserProvider } from './UserContext';
import './App.css'


function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/complete-profile" element={<CompleteProfile />} />
          <Route path="/users/:userId" element={<Home />} />
          <Route path="/users/:userId/todos" element={<Todos />} />
          <Route path="/users/:userId/posts" element={<Posts />} />
          <Route path="/users/:userId/posts/:postId" element={<Posts />} />
          <Route path="/users/:userId/posts/:postId/comments" element={<Posts />} />
          <Route path="/users/:userId/albums" element={<Albums />} />
          <Route path="/users/:userId/albums/:albumId/photos" element={<Photos />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App
