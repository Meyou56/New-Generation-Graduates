import { useState, useEffect } from 'react';
import './UserPage.css';

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    address: {
        street: string;
        suite: string;
        city: string;
       zipcode: string;
        geo: {
            lat: string;
            lng: string;
        } 
    }
    website: string;
    company: {
        name : string;
        catchPhrase: string;
        bs: string;
    }
}

const HomePage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://jsonplaceholder.typicode.com/users');

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            setUsers(data);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'An error occcurred');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);
    
    if (loading) {
        return <div className="loading-message">🚀 กำลังโหลดข้อมูลผู้ใช้...</div>;
    }

    if (error) {
        return <div className="error-message">❌ เกิดข้อผิดพลาดในการโหลด: {error}</div>;
    }

    return (
        <div className="user-list-container">
            <h1>Users List</h1>
            {users.length === 0 ? (
                <div className="no-data-message">ไม่พบข้อมูลผู้ใช้</div>
            ) : (
                users.map((user) => ( // เปลี่ยนชื่อตัวแปรซ้ำจาก users เป็น user
                    <div key={user.id} className="card-Student">
                        {/* <p><strong>No.</strong> {user.id}</p>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Email:</strong> {user.email} </p>
                        <p><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p> */}
                        <p><strong>No.</strong> {user.id}</p>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                        <p><strong>Email:</strong> {user.email} </p>
                        <p><strong>Website:</strong> {user.website}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default HomePage;