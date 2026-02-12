import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export const createWebSocketClient = (onMessageReceived, onReadReceipt) => {
  const client = new Client({
    webSocketFactory: () => new SockJS(`${import.meta.env.VITE_BASE_URL}/ws`),
    debug: (str) => console.log('STOMP Debug:', str),
    
    reconnectDelay: 5000,
    heartbeatIncoming: 4000,
    heartbeatOutgoing: 4000,

    onConnect: () => {
      console.log('✅ WebSocket Connected');
    },

    onDisconnect: () => {
      console.log('❌ WebSocket Disconnected');
    },

    onStompError: (frame) => {
      console.error('❌ STOMP Error:', frame);
    },
  });

  return client;
};
