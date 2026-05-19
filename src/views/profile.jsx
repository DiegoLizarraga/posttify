import { useParams } from 'react-router';
import useFetch from '../hooks/userfetch';
import { GoHome, GoPackage, GoAlert } from "react-icons/go";

const Profile = () => {
    const { userId } = useParams();

    const { data: user, loading: loadingUser } = useFetch(`http://localhost:8000/users/${userId}`);
    const { data: posts, loading: loadingPosts, error } = useFetch(`http://localhost:8000/users/${userId}/posts`);

    if (loadingUser || loadingPosts) return <p className="p-4">Cargando...</p>;
    if (error) return <p className="p-4">Error: {error}</p>;

    return (
        <>
            <div className="flex flex-col h-screen">
                <div className="h-[80px] bg-amber-500 flex items-center gap-6 px-4">
                    <div className="font-bold">{user?.username}</div>
                    <div>{user?.name} {user?.lastname}</div>
                    <div>{posts.length} posts</div>
                </div>
                <div className="flex-1 flex flex-wrap gap-2 p-2 bg-red-300 overflow-y-auto">
                    {posts.map((post) => (
                        <div key={post.id} className="h-[150px] w-[120px] bg-orange-800 text-white text-xs p-1 overflow-hidden">
                            {post.id}
                        </div>
                    ))}
                </div>
                <div className="h-[50px] flex gap-4 justify-center items-center bg-blue-300">
                    <GoHome className="w-8 h-8" />
                    <GoPackage className="w-8 h-8" />
                    <GoAlert className="w-8 h-8" />
                </div>
            </div>
        </>
    );
};

export default Profile;
