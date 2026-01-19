import React, { useContext } from 'react';
import { SocketContext } from '../context/SocketContext';
import { UserContext } from '../context/UserContext';
import IdControl from './IdControl';
import { Trash2, Users } from 'lucide-react';

const Sidebar = ({ activeChatId, onSelectUser, onClearHistory }) => {
    const { onlineUsers } = useContext(SocketContext);
    const { myId } = useContext(UserContext);

    const others = onlineUsers.filter(u => u.userId !== myId);

    return (
        <aside className="glass-panel" style={{
            width: '300px',
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid var(--glass-border)',
            height: '100%',
            zIndex: 10
        }}>
            <div style={{ padding: '20px' }}>
                <h1 style={{ margin: '0 0 20px 0', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Stranger 101</h1>
                <IdControl />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#aaa' }}>
                        <Users size={16} />
                        <span>ONLINE ({others.length})</span>
                    </div>
                </div>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
                {others.map(user => (
                    <div
                        key={user.userId}
                        onClick={() => onSelectUser(user.userId)}
                        className="glass-panel"
                        style={{
                            padding: '12px',
                            marginBottom: '8px',
                            cursor: 'pointer',
                            borderRadius: '8px',
                            backgroundColor: activeChatId === user.userId ? 'rgba(139, 92, 246, 0.25)' : 'rgba(255, 255, 255, 0.03)',
                            border: activeChatId === user.userId ? '1px solid var(--accent-color)' : '1px solid transparent',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}
                    >
                        <span style={{ fontWeight: '500' }}>{user.userId}</span>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }}></div>
                    </div>
                ))}

                {others.length === 0 && (
                    <div style={{ padding: '20px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                        No one else is here... yet.
                    </div>
                )}
            </div>

            <div style={{ padding: '20px', borderTop: '1px solid var(--glass-border)' }}>
                <button
                    className="glass-btn"
                    disabled
                    style={{ width: '100%', marginBottom: '8px', opacity: 0.5, cursor: 'not-allowed' }}
                >
                    Multiplayer (Coming Soon)
                </button>
                <button
                    className="glass-btn danger"
                    style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}
                    onClick={() => {
                        if (window.confirm("Are you sure you want to delete all chat history?")) {
                            onClearHistory();
                        }
                    }}
                >
                    <Trash2 size={16} />
                    Clear History
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
