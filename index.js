const express = require("express")
const http = require("http")
const path = require("path")
const { Server } = require("socket.io")
const app = express()

const server = http.createServer(app)
app.use(express.static(path.resolve("./public")))
const port = 9000

const io = new Server(server)

io.on("connection", (socket) => {
  //   console.log("A new user has been connected", socket.id)
  socket.on("user-message", (message) => {
    console.log(`The user-message is:`, message)
    // send the received message to all
    io.emit("current-message", message)
  })
})

app.get("/", (req, res) => {
  return res.sendFile("/public/index.html")
})

server.listen(port, () => {
  console.log(`Server is running at port: ${port}`)
})
