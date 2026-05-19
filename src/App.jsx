import { Routes, Route } from 'react-router';
import Home from './views/Home';
import Profile from './views/profile';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/profile/:userId" element={<Profile />} />
    </Routes>
  );
}

export default App;
