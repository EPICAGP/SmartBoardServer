const WebSocket = require("ws");

const server = new WebSocket.Server({
    port: 8080
});

console.log("EduKart Remote Server Started");
console.log("ws://YOUR_PC_IP:8080");

server.on("connection", (socket) => {

    console.log("Device Connected");

    socket.send("CONNECTED");

    socket.on("message", (msg) => {

        console.log("Command:", msg.toString());

        // Here we will later send commands to the smart board

    });

    socket.on("close", () => {

        console.log("Disconnected");

    });

});