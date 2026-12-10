import Map from "../models/wsUserMap.js"

const workspaceHandler = (io) => {
    const joinRoom = async (userId, workspaceId) => {
        const isValid = await Map.findOne({userId: userId, workspaceId: workspaceId})
        if (!isValid) {
            throw new Error("User is not mapped to the workspace");
        }
        io.in(`user${userId}`).socketsJoin(`workspace${workspaceId}`);
    }

    const leaveRoom = async (userId, workspaceId) => {
        const isValid = await Map.findOne({userId: userId, workspaceId: workspaceId})
        if (isValid) {
            throw new Error("User is mapped to the workspace, remove them to remove the connection from room");
        }
        io.in(`user${userId}`).socketsLeave(`workspace${workspaceId}`);
    }

    const broadCastEvent = (workspaceId, eventType, metaData) => {
        io.to(`workspace${workspaceId}`).emit(eventType, metaData);
    }

    return {
        joinRoom,
        leaveRoom,
        broadCastEvent
    }
}

export default workspaceHandler;