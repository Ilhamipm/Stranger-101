import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare } from 'lucide-react';

const ChatArea = ({ activeChatId, messages, onSendMessage }) => {
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, activeChatId]);

    const handleSend = (e) => {
        e.preventDefault();
        if (inputText.trim() && activeChatId) {
            onSendMessage(activeChatId, inputText.trim());
            setInputText('');
        }
    };

    if (!activeChatId) {
        return (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                <div className="glass-panel" style={{ padding: '40px', borderRadius: '50%', marginBottom: '20px' }}>
                    <MessageSquare size={48} style={{ opacity: 0.5 }} />
                </div>
                <h2>Select a stranger to start chatting</h2>
                <p>Your messages are saved locally on your device.</p>
            </div>
        );
    }

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>

            {/* Header */}
            <div className="glass-panel" style={{
                padding: '16px 24px',
                borderRadius: '0',
                borderLeft: 'none',
                borderRight: 'none',
                borderTop: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
            }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                    {activeChatId.substring(0, 2).toUpperCase()}
                </div>
                <div>
                    <div style={{ fontWeight: 'bold' }}>{activeChatId}</div>
                    <div style={{ fontSize: '12px', color: '#10b981' }}>Online</div>
                </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {messages.length === 0 && (
                    <div style={{ textAlign: 'center', marginTop: '40px', opacity: 0.5 }}>
                        Say hello to {activeChatId}!
                    </div>
                )}

                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        style={{
                            alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                            maxWidth: '70%',
                        }}
                    >
                        <div
                            className="glass-panel"
                            style={{
                                padding: '10px 16px',
                                borderRadius: '16px',
                                borderBottomRightRadius: msg.sender === 'me' ? '4px' : '16px',
                                borderBottomLeftRadius: msg.sender === 'me' ? '16px' : '4px',
                                background: msg.sender === 'me' ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                                border: msg.sender === 'me' ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            {msg.text}
                        </div>
                        <div style={{ fontSize: '10px', marginTop: '4px', opacity: 0.6, textAlign: msg.sender === 'me' ? 'right' : 'left' }}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '20px' }}>
                <form
                    onSubmit={handleSend}
                    className="glass-panel"
                    style={{
                        display: 'flex',
                        padding: '8px',
                        borderRadius: '12px',
                        gap: '8px'
                    }}
                >
                    <input
                        className="glass-input"
                        style={{ flex: 1, background: 'transparent', border: 'none' }}
                        placeholder="Type a message..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                    />
                    <button type="submit" className="glass-btn" style={{ borderRadius: '8px', padding: '8px 12px' }}>
                        <Send size={20} />
                    </button>
                </form>
            </div>

        </div>
    );
};

export default ChatArea;
