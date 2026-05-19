import { Link } from 'react-router';
import useFetch from '../hooks/userfetch';

const Home = () => {
    const { data, loading, error } = useFetch('http://localhost:8000/users/');

    if (loading) return <p>Cargando...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Usuarios</h1>
            <ul className="flex flex-col gap-2">
                {data.map((user) => (
                    <li key={user.id}>
                        <Link
                            to={`/profile/${user.id}`}
                            className="text-blue-500 underline"
                        >
                            {user.username ?? user.name ?? user.id}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Home;
