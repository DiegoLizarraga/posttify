import { Routes, Route, Navigate } from 'react-router';
import { UserProvider, useUser } from './context/UserContext';
import Home from './views/Home';
import Profile from './views/profile';
import PostDetail from './views/PostDetail';
import Login from './views/Login';
import './App.css';

const ProtectedRoute = ({ children }) => {
    const { currentUser } = useUser();
    if (!currentUser) return <Navigate to="/login" />;
    return children;
};

function App() {
    return (
        <UserProvider>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                <Route path="/profile/:userId" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/post/:postId" element={<ProtectedRoute><PostDetail /></ProtectedRoute>} />
            </Routes>
        </UserProvider>
    );
}

export default App;
