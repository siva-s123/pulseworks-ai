import { io } from "socket.io-client"

let socketBackend = import.meta.env.VITE_API_URL;
const socket = io(socketBackend, {
    autoConnect : false,
    // auth: {
    //     token: localStorage.getItem("token")
    // }
});

export default socket