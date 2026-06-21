const users = {}
function registerSocketHandlers(io){
    io.on('connection', (socket) =>{
        console.log('Пользователь подключился: ' + socket.id)
        socket.on('chatMessage', (msg) => {
            const name = users[socket.id] || 'Гость'
            console.log('Получено сообщение от ' + name + ': ' + msg)
            io.emit('chatMessage', {id: socket.id, name: name, text: msg, time: Date.now()})
        })
        socket.on('join', (name) =>{
            console.log('Пользователь ' + name + ' присоединился с id: ' + socket.id)
            users[socket.id] = name
            io.emit('chatMessage', {name: 'Cистема', text: name + ' присоединился к чату.', system: true})
        })
        socket.on('disconnect', () =>{
            const name = users[socket.id]
            console.log('Пользователь отключился: ' + socket.id)
            delete users[socket.id]
            if (name){
                io.emit('chatMessage', {name: 'Cистема', text: name + ' покинул чат.', system: true})
            }
        })
    })
}

module.exports = { registerSocketHandlers }