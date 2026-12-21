import app from "./src/app.js";
import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer(app);

const io = new Server(httpServer, {
  /* options */
});

io.on("connection", (socket) => {
  console.log(`A user connected , id= ${socket.id}`);

  socket.on("elon",()=>{
    console.log("Elon event listened ")

    socket.emit("musk2",()=>{// postman pr jayega
        console.log("Musk2 fired ")
    })

    socket.broadcast.emit("musk3",()=>{ // postman pr nahi jayega
        console.log("Musk3 fired on broadcast")
    })

    io.emit("musk",()=>{// server ke through fire hua hai postman pr jayega
        console.log("Musk event fired by the server")
    })
  })

  socket.on("disconnect", () => {
    console.log(`User disconnected , id = ${socket.id}`);
  });
});

httpServer.listen(3000, () => {
  console.log("Server is listening on port:3000");
});
