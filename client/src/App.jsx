import React, { useState, useEffect, useContext } from 'react';
import { SocketContext } from './context/SocketContext';
import { UserContext } from './context/UserContext';
import { useChatHistory } from './hooks/useChatHistory';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import { Menu, X } from 'lucide-react';

function App() {
    const { socket } = useContext(SocketContext);
    const { myId } = useContext(UserContext);
    const { history, addMessage, clearHistory } = useChatHistory(myId);
    const [activeChatId, setActiveChatId] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Handle incoming messages
    useEffect(() => {
        if (!socket) return;

        const handlePrivateMessage = ({ from, message, timestamp }) => {
            addMessage(from, message, false);
            // Optional: Sound or notification here
        };

        socket.on('private_message', handlePrivateMessage);

        return () => {
            socket.off('private_message', handlePrivateMessage);
        };
    }, [socket, addMessage]);

    const handleSendMessage = (toId, text) => {
        if (socket) {
            socket.emit('private_message', {
                toUserId: toId,
                message: text,
                fromUserId: myId
            });
            addMessage(toId, text, true);
        }
    };

    const currentMessages = activeChatId ? (history[activeChatId] || []) : [];

    return (
        <div className="app-container">

            {/* Mobile Menu Button */}
            <button
                className="glass-btn mobile-menu-btn"
                style={{
                    position: 'fixed',
                    top: '10px',
                    left: '10px',
                    zIndex: 100,
                    padding: '8px',
                    display: 'none' // Hidden by default, shown via media query in CSS (injected below or via inline style)
                }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
                {mobileMenuOpen ? <X /> : <Menu />}
            </button>

            {/* Styled JSX for Mobile Responsiveness since we used inline styles mostly */}
            <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
          aside {
            position: fixed;
            left: ${mobileMenuOpen ? '0' : '-100%'};
            top: 0;
            bottom: 0;
            background: #0f0f13 !important; /* Force solid bg for readability */
            transition: left 0.3s ease;
            width: 80% !important;
            box-shadow: 10px 0 20px rgba(0,0,0,0.5);
          }
        }
      `}</style>

            <Sidebar
                activeChatId={activeChatId}
                onSelectUser={(id) => {
                    setActiveChatId(id);
                    setMobileMenuOpen(false);
                }}
                onClearHistory={() => {
                    clearHistory();
                    setActiveChatId(null);
                }}
            />

            <ChatArea
                activeChatId={activeChatId}
                messages={currentMessages}
                onSendMessage={handleSendMessage}
            />
        </div>
    );
}

export default App;
