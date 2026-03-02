import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';

export let stompClient = null;

export const connectWebSocket = (token, onMessageReceived) => {
    stompClient = new Client({
        webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
        connectHeaders: {
            Authorization: `Bearer ${token}`
        },
        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,
    });

    stompClient.onConnect = (frame) => {
        console.log('Connected: ' + frame);

        // Default internal message queue
        stompClient.subscribe('/user/queue/messages', (messageOutput) => {
            const message = JSON.parse(messageOutput.body);
            if (onMessageReceived) onMessageReceived(message);
        });
    };

    stompClient.onStompError = (frame) => {
        console.error('Broker reported error: ' + frame.headers['message']);
        console.error('Additional details: ' + frame.body);
    };

    stompClient.activate();
};

export const subscribeToTopic = (topic, callback) => {
    if (stompClient && stompClient.connected) {
        return stompClient.subscribe(topic, (message) => {
            callback(JSON.parse(message.body));
        });
    }
    return null;
};


export const sendMessage = (messageStr, token) => {
    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: '/app/chat.sendMessage',
            headers: { Authorization: `Bearer ${token}` },
            body: messageStr
        });
    } else {
        console.error('STOMP client is not connected!');
    }
};

export const disconnectWebSocket = () => {
    if (stompClient !== null) {
        stompClient.deactivate();
    }
    console.log("Disconnected");
};
