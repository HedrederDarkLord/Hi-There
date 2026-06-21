const { disconnect } = require('cluster')
const express = require('express')
const http = require('http')
const { Server } = require('socket.io')

const {PORT} = require('./src/config')
const { registerSocketHandlers } = require('./src/SocketHandlers')

const app = express()
app.use(express.static('public'))
const server = http.createServer(app)
const io = new Server(server)
app.get("/about",(req, res) => {
    res.send("Hay!")
})
registerSocketHandlers(io)

server.listen(PORT, ()=> {
    console.log('Server is open: http://localhost:' + PORT)
})

//const server = http.createServer((req, res) => {
//    res.writeHead(200, {'Content-Type' : 'text/plain; charset=utf-8'})
//    res.end("Hay!")
//})