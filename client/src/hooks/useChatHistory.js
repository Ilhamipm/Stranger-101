import { useState, useEffect } from 'react';

export const useChatHistory = (myId) => {
    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem('stranger101_history');
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem('stranger101_history', JSON.stringify(history));
    }, [history]);

    const addMessage = (otherUserId, message, isMyMessage = false) => {
        setHistory(prev => {
            const userHistory = prev[otherUserId] || [];
            const newMsg = {
                id: Date.now(),
                text: message,
                sender: isMyMessage ? 'me' : 'them',
                timestamp: new Date().toISOString()
            };

            return {
                ...prev,
                [otherUserId]: [...userHistory, newMsg]
            };
        });
    };

    const clearHistory = () => {
        setHistory({});
    };

    return { history, addMessage, clearHistory };
};
