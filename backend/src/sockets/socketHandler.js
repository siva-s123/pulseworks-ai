const socketHandler = (io) => {
    io.on("connection", (socket) => {

        const userId = socket.data.user.userId;
        socket.join(`user${userId}`);
        console.log("A user connected with id " + socket.id, socket.rooms);

        socket.on("send_message", (data) => {
            console.log("Received message:", data);
            socket.emit("receive_message", {
                response: "Message received successfully", data
            });
        })

        socket.on("disconnect", () => {
            console.log("A user disconnected");
        });
    });
};

export default socketHandler;

