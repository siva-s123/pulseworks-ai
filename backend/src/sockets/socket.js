import server from "../server.js";
import { Server } from "socket.io";

const io = new Server(server);

io.on("connection", (socket) => {
    console.log("A user connected with id " + socket.id);

    socket.on("send_message", (data) => {
        console.log("Received message:", data);
        socket.broadcast.emit("receive_message", {
            response: "Message received successfully", data
        });
    })

    socket.on("join_room", (roomId) => {
      console.log("User is needed to join roomId ", roomId);
      if (roomId) {
        socket.join(roomId);
        console.log("Added to a room ", socket.rooms);
      }
    })

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    });

});