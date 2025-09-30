import EventEmitter from "events";

try {
    const emitter = new EventEmitter()

emitter.on('message', (msg)=> { 
    console.log("Recieved", msg)
})

emitter.emit('message', 'Hello Events!')
} catch (error) {
    console.log("Error:", error)
}