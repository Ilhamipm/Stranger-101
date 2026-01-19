import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [myId, setMyId] = useState(() => {
        return localStorage.getItem('stranger101_id') || `User-${Math.floor(Math.random() * 10000)}`;
    });

    useEffect(() => {
        localStorage.setItem('stranger101_id', myId);
    }, [myId]);

    const updateId = (newId) => {
        setMyId(newId);
    };

    return (
        <UserContext.Provider value={{ myId, updateId }}>
            {children}
        </UserContext.Provider>
    );
};
