import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import * as api from '../services/api';

export default function ProfilePage() {
  const { currentUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');

  useEffect(() => {
    let mounted = true;
    if (!currentUser) return;
    api.getEmployees().then(list => {
      const p = list.find(e => e.email === currentUser.email);
      if (mounted) {
        setProfile(p || null);
        if (p) { setName(p.name); setTitle(p.title || ''); }
      }
    });
    return () => mounted = false;
  }, [currentUser]);

  const save = async () => {
    if (!profile) return;
    const updated = await api.updateEmployee(profile.id, { ...profile, name, title });
    setProfile(updated);
    setEditing(false);
  };

  if (!currentUser) return <div>Please log in to view your profile.</div>;

  return (
    <div>
      <h2>My Profile</h2>
      {profile ? (
        <div className="card">
          {editing ? (
            <div>
              <label>Name<input value={name} onChange={e=>setName(e.target.value)} /></label>
              <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
              <div className="form-actions">
                <button className="btn" onClick={()=>setEditing(false)}>Cancel</button>
                <button className="btn primary" onClick={save}>Save</button>
              </div>
            </div>
          ) : (
            <div>
              <div><strong>{profile.name}</strong></div>
              <div className="meta">{profile.title}</div>
              <div className="form-actions"><button className="btn" onClick={()=>setEditing(true)}>Edit</button></div>
            </div>
          )}
        </div>
      ) : (
        <div className="card">No profile found for your account.</div>
      )}
    </div>
  );
}
