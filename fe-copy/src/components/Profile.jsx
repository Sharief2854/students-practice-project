import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch logged-in user's profile from backend by passing JWT token in headers
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/auth/profile`, {
          headers: { 
            Authorization: `Bearer ${token}` 
          },
        });
        setProfile(res.data);
      } catch (err) {
        setError('Failed to load profile');
      }
    };
    fetchProfile();
  }, []);

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!profile) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="card" style={{ maxWidth: 500 }}>
      <h2>My Profile</h2>
      <p>
        <strong>Name:</strong> {profile.name}
      </p>
      <p>
        <strong>Email:</strong> {profile.email}
      </p>
      <p>
        <strong>Role:</strong> <span className="badge">{profile.role}</span>
      </p>
      <p>
        <strong>Joined:</strong> {new Date(profile.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}
