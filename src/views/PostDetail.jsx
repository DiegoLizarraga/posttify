import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import { GoHeart, GoComment, GoChevronLeft, GoChevronRight } from 'react-icons/go';
import useFetch from '../hooks/userfetch';
import { useUser } from '../context/UserContext';
import BottomNav from '../components/BottomNav';

const PostDetail = () => {
    const { postId } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useUser();
    const { data: post, refetch } = useFetch(`http://localhost:8000/posts/${postId}`);

    const [imgIndex, setImgIndex] = useState(0);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const images = post?.images ?? [];
    const likes = post?.likes ?? [];
    const comments = post?.comments ?? [];
    const isLiked = likes.some(l => String(l.user_id) === String(currentUser?.id));

    const toggleLike = async () => {
        try {
            if (isLiked) {
                await fetch(`http://localhost:8000/posts/${postId}/likes/${currentUser.id}`, {
                    method: 'DELETE',
                });
            } else {
                await fetch(`http://localhost:8000/posts/${postId}/likes`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ user_id: currentUser.id, post_id: postId }),
                });
            }
            refetch();
        } catch (err) {
            console.log(err);
        }
    };

    const submitComment = async (e) => {
        e.preventDefault();
        if (!comment.trim()) return;
        setSubmitting(true);
        try {
            await fetch(`http://localhost:8000/posts/${postId}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: comment, user_id: currentUser.id, post_id: postId }),
            });
            setComment('');
            refetch();
        } catch (err) {
            console.log(err);
        } finally {
            setSubmitting(false);
        }
    };

    if (!post?.id) return (
        <div className="flex items-center justify-center h-screen bg-white">
            <p className="text-gray-400">Cargando...</p>
        </div>
    );

    return (
        <div className="flex flex-col h-screen bg-white max-w-md mx-auto">
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
                <button onClick={() => navigate(-1)}>
                    <GoChevronLeft className="w-6 h-6" />
                </button>
                <span className="font-semibold text-sm">Publicación</span>
            </div>

            <div className="flex-1 overflow-y-auto">
                {/* Imagen(es) */}
                <div className="relative w-full aspect-square bg-gray-100">
                    {images.length > 0 ? (
                        <>
                            <img
                                src={images[imgIndex].url}
                                alt=""
                                className="w-full h-full object-cover"
                            />
                            {images.length > 1 && (
                                <>
                                    {imgIndex > 0 && (
                                        <button
                                            onClick={() => setImgIndex(i => i - 1)}
                                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 rounded-full p-1"
                                        >
                                            <GoChevronLeft className="w-5 h-5 text-white" />
                                        </button>
                                    )}
                                    {imgIndex < images.length - 1 && (
                                        <button
                                            onClick={() => setImgIndex(i => i + 1)}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 rounded-full p-1"
                                        >
                                            <GoChevronRight className="w-5 h-5 text-white" />
                                        </button>
                                    )}
                                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
                                        {images.map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-1.5 h-1.5 rounded-full ${i === imgIndex ? 'bg-white' : 'bg-white/50'}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <span className="text-gray-300 text-sm">Sin imagen</span>
                        </div>
                    )}
                </div>

                {/* Acciones like/comment */}
                <div className="px-4 py-2 flex items-center gap-4">
                    <button onClick={toggleLike}>
                        <GoHeart
                            className={`w-7 h-7 transition-colors ${isLiked ? 'text-red-500 fill-red-500' : 'text-gray-800'}`}
                        />
                    </button>
                    <GoComment className="w-7 h-7 text-gray-800" />
                </div>

                {/* Likes */}
                <div className="px-4 pb-1">
                    <span className="font-semibold text-sm">{likes.length} Me gusta</span>
                </div>

                {/* Descripcion */}
                <div className="px-4 pb-3">
                    <span className="text-sm">{post.description}</span>
                </div>

                <div className="border-t border-gray-100 mx-4" />

                {/* Comentarios */}
                <div className="px-4 pt-3 pb-4 flex flex-col gap-3">
                    <span className="text-gray-400 text-xs uppercase tracking-wide">
                        {comments.length} comentarios
                    </span>
                    {comments.map((c) => (
                        <div key={c.id} className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 flex items-center justify-center">
                                <span className="text-xs text-gray-500">U</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold text-gray-500">
                                    {String(c.user_id).slice(0, 8)}...
                                </span>
                                <span className="text-sm">{c.content}</span>
                                <span className="text-xs text-gray-400 mt-0.5">
                                    {new Date(c.created_at).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Input comentario */}
            <form onSubmit={submitComment} className="border-t border-gray-200 px-4 py-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 flex items-center justify-center">
                    <span className="text-xs text-gray-500 uppercase">{currentUser?.username?.[0]}</span>
                </div>
                <input
                    className="flex-1 text-sm outline-none placeholder:text-gray-400"
                    placeholder="Añade un comentario..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                />
                <button
                    type="submit"
                    disabled={submitting || !comment.trim()}
                    className="text-blue-500 text-sm font-semibold disabled:opacity-40"
                >
                    Publicar
                </button>
            </form>

            <BottomNav onBack={() => navigate(-1)} />
        </div>
    );
};

export default PostDetail;
