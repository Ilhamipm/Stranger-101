import React, { useContext, useState, useEffect } from 'react';
import { UserContext } from '../context/UserContext';
import { Edit2, Check } from 'lucide-react';

const IdControl = () => {
    const { myId, updateId } = useContext(UserContext);
    const [isEditing, setIsEditing] = useState(false);
    const [tempId, setTempId] = useState(myId);

    useEffect(() => {
        setTempId(myId);
    }, [myId]);

    const handleSave = () => {
        if (tempId.trim()) {
            updateId(tempId.trim());
            setIsEditing(false);
            // Ideally re-register with socket here or handle via effect dependencies in SocketContext
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
            <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '4px' }}>YOUR IDENTITY</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {isEditing ? (
                    <>
                        <input
                            className="glass-input"
                            value={tempId}
                            onChange={(e) => setTempId(e.target.value)}
                            style={{ flex: 1 }}
                        />
                        <button className="glass-btn" onClick={handleSave}><Check size={16} /></button>
                    </>
                ) : (
                    <>
                        <span style={{ fontSize: '18px', fontWeight: 'bold', flex: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}>
                            {myId}
                        </span>
                        <button className="glass-btn" onClick={() => setIsEditing(true)}><Edit2 size={16} /></button>
                    </>
                )}
            </div>
        </div>
    );
};

export default IdControl;
