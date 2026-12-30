import app from "./src/app.js";
import { createServer } from "http";
import { Server } from "socket.io";
import { instrument } from "@socket.io/admin-ui";

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: ["https://admin.socket.io"],
    credentials: true,
  },
});
let i = 0;

instrument(io, {
  auth: false,
  mode: "development",
});


io.on("connection", (socket) => {
  i++;
  console.log(`${i} ${i > 1 ? "users" : "user"} connected ${socket.id}`);

  socket.on("sendMessage", (message) => {
    io.emit("receivedMessage", message);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
    i--;
  });
});

httpServer.listen(3000, () => {
  console.log("Server is listening on port 3000");
});
