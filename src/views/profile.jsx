import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import { GoPlus, GoPencil, GoTrash, GoX } from 'react-icons/go';
import useFetch from '../hooks/userfetch';
import { useUser } from '../context/UserContext';
import BottomNav from '../components/BottomNav';

const Profile = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useUser();
    const isOwner = String(currentUser?.id) === String(userId);

    const [files, setFiles] = useState([]);
    const [description, setDescription] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [postMenuId, setPostMenuId] = useState(null);

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    const submitPost = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('user_id', userId);
        formData.append('description', description);
        files.forEach((file) => formData.append('files', file));
        try {
            const res = await fetch('http://localhost:8000/posts/', {
                method: 'POST',
                body: formData,
            });
            const post = await res.json();
            console.log(post);
            setFiles([]);
            setDescription('');
            setShowCreateModal(false);
            window.location.reload();
        } catch (error) {
            console.log(error);
        }
    };

    const deletePost = async (postId) => {
        try {
            await fetch(`http://localhost:8000/posts/${postId}`, { method: 'DELETE' });
            setPostMenuId(null);
            window.location.reload();
        } catch (error) {
            console.log(error);
        }
    };

    const { data: user } = useFetch(`http://localhost:8000/users/${userId}`);
    const { data: posts } = useFetch(`http://localhost:8000/users/${userId}/posts`);

    return (
        <div className="flex flex-col h-screen bg-white max-w-md mx-auto relative">

            {/* Modal crear post */}
            {showCreateModal && (
                <div className="absolute inset-0 z-50 bg-black/50 flex items-end">
                    <div className="bg-white w-full rounded-t-2xl p-5 flex flex-col gap-3">
                        <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-base">Nueva publicación</span>
                            <button onClick={() => setShowCreateModal(false)}>
                                <GoX className="w-6 h-6 text-gray-500" />
                            </button>
                        </div>
                        <form name="uploadForm" onSubmit={submitPost} className="flex flex-col gap-3">
                            <input
                                className="text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-gray-400"
                                placeholder="Descripción..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                            <input type="file" multiple accept="image/*" onChange={handleFileChange} className="text-sm text-gray-500" />
                            <button type="submit" className="bg-blue-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-600">
                                Publicar
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Menú editar/borrar */}
            {postMenuId && (
                <div className="absolute inset-0 z-50 bg-black/50 flex items-end">
                    <div className="bg-white w-full rounded-t-2xl p-5 flex flex-col gap-2">
                        <button
                            onClick={() => { navigate(`/post/${postMenuId}`); setPostMenuId(null); }}
                            className="flex items-center gap-3 py-3 px-2 hover:bg-gray-50 rounded-lg text-sm"
                        >
                            <GoPencil className="w-5 h-5" /> Ver publicación
                        </button>
                        <button
                            onClick={() => deletePost(postMenuId)}
                            className="flex items-center gap-3 py-3 px-2 hover:bg-red-50 rounded-lg text-sm text-red-500"
                        >
                            <GoTrash className="w-5 h-5" /> Eliminar publicación
                        </button>
                        <button onClick={() => setPostMenuId(null)} className="py-3 text-sm text-gray-400">
                            Cancelar
                        </button>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <span className="font-bold text-base">{user?.username}</span>
                {isOwner && (
                    <button onClick={() => setShowCreateModal(true)}>
                        <GoPlus className="w-7 h-7" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto">
                {/* Info perfil */}
                <div className="flex items-center gap-6 px-4 py-5">
                    <div className="w-20 h-20 rounded-full bg-gray-200 shrink-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-gray-400 uppercase">{user?.username?.[0]}</span>
                    </div>
                    <div className="flex gap-6">
                        <div className="flex flex-col items-center">
                            <span className="font-bold text-sm">{posts.length}</span>
                            <span className="text-xs text-gray-500">publicaciones</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="font-bold text-sm">0</span>
                            <span className="text-xs text-gray-500">seguidores</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="font-bold text-sm">0</span>
                            <span className="text-xs text-gray-500">seguidos</span>
                        </div>
                    </div>
                </div>

                <div className="px-4 pb-4">
                    <p className="font-semibold text-sm">{user?.name} {user?.lastname}</p>
                </div>

                <div className="border-t border-gray-200" />

                {/* Grid posts */}
                <div className="grid grid-cols-3 gap-0.5">
                    {posts.map((post) => (
                        <div key={post.id} className="relative aspect-square group">
                            <button onClick={() => navigate(`/post/${post.id}`)} className="w-full h-full">
                                {post.images?.[0]?.url ? (
                                    <img src={post.images[0].url} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                        <span className="text-gray-400 text-xs p-1 text-center line-clamp-3">{post.description}</span>
                                    </div>
                                )}
                            </button>
                            {isOwner && (
                                <button
                                    onClick={() => setPostMenuId(post.id)}
                                    className="absolute top-1 right-1 bg-black/40 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <GoPencil className="w-3.5 h-3.5 text-white" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <BottomNav onBack={() => navigate(-1)} />
        </div>
    );
};

export default Profile;
