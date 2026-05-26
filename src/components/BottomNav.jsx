import { useNavigate } from 'react-router';
import { GoArrowLeft, GoHome, GoPerson } from 'react-icons/go';
import { useUser } from '../context/UserContext';

const BottomNav = ({ onBack }) => {
    const navigate = useNavigate();
    const { currentUser, logout } = useUser();

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            logout();
            navigate('/login');
        }
    };

    return (
        <div className="border-t border-gray-200 h-14 flex items-center justify-around px-8 bg-white">
            <button onClick={handleBack} className="p-2 text-gray-700 hover:text-black">
                <GoArrowLeft className="w-6 h-6" />
            </button>
            <button onClick={() => navigate('/')} className="p-2 text-gray-700 hover:text-black">
                <GoHome className="w-6 h-6" />
            </button>
            <button
                onClick={() => currentUser && navigate(`/profile/${currentUser.id}`)}
                className="p-2 text-gray-700 hover:text-black"
            >
                <GoPerson className="w-6 h-6" />
            </button>
        </div>
    );
};

export default BottomNav;
