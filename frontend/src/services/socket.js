import { io } from "socket.io-client";

const socket = io("https://india-ai-open-8xlm.onrender.com", {
    autoConnect: true,
    transports: ["websocket", "polling"]
});

export default socket;