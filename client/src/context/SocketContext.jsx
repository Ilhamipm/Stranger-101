import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { UserContext } from './UserContext';

export const SocketContext = createContext();

const URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';

export const SocketProvider = ({ children }) => {
    const { myId } = useContext(UserContext);
    const [socket, setSocket] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);

    useEffect(() => {
        const newSocket = io(URL);
        setSocket(newSocket);

        return () => newSocket.close();
    }, []);

    useEffect(() => {
        if (socket && myId) {
            socket.emit('register', myId);

            socket.on('user_list', (users) => {
                setOnlineUsers(users);
            });
        }
    }, [socket, myId]);

    return (
        <SocketContext.Provider value={{ socket, onlineUsers }}>
            {children}
        </SocketContext.Provider>
    );
};
