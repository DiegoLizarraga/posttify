import { Link } from 'react-router';
import useFetch from '../hooks/userfetch';
import { useUser } from '../context/UserContext';
import BottomNav from '../components/BottomNav';

const Home = () => {
    const { data, loading, error } = useFetch('http://localhost:8000/users/');
    const { currentUser } = useUser();

    if (loading) return (
        <div className="flex items-center justify-center h-screen bg-white">
            <p className="text-gray-400 text-sm">Cargando...</p>
        </div>
    );
    if (error) return (
        <div className="flex items-center justify-center h-screen bg-white">
            <p className="text-red-400 text-sm">Error: {error}</p>
        </div>
    );

    return (
        <div className="flex flex-col h-screen bg-white max-w-md mx-auto">
            {/* Header */}
            <div className="px-4 py-3 border-b border-gray-200">
                <h1 className="text-xl font-bold tracking-tight">posttify</h1>
            </div>

            {/* Stories */}
            <div className="flex gap-4 px-4 py-3 border-b border-gray-100 overflow-x-auto">
                {data.map((user) => (
                    <Link
                        key={user.id}
                        to={`/profile/${user.id}`}
                        className="flex flex-col items-center gap-1 shrink-0"
                    >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                            <div className="w-full h-full rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                                <span className="text-lg font-bold text-gray-500 uppercase">
                                    {user.username?.[0]}
                                </span>
                            </div>
                        </div>
                        <span className="text-xs text-gray-700 max-w-[64px] truncate">{user.username}</span>
                    </Link>
                ))}
            </div>

            {/* Lista */}
            <div className="flex-1 overflow-y-auto">
                {data
                    .filter(u => String(u.id) !== String(currentUser?.id))
                    .map((user) => (
                        <Link
                            key={user.id}
                            to={`/profile/${user.id}`}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                        >
                            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px] shrink-0">
                                <div className="w-full h-full rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                                    <span className="text-sm font-bold text-gray-500 uppercase">
                                        {user.username?.[0]}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-gray-900">{user.username}</span>
                                <span className="text-xs text-gray-400">{user.name} {user.lastname}</span>
                            </div>
                        </Link>
                    ))}
            </div>

            <BottomNav />
        </div>
    );
};

export default Home;
