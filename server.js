import fastify from "fastify";
import connection from "./db.js"

const app = fastify({logger:true})


app.register(connection)

app.get('/',(req , replay)=>{
   replay.send("Hello")
})

app.listen({port:3000},()=>{
    console.log("This port has running");
    
})