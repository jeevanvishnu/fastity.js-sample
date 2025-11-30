import fp from "fastify-plugin"
import mongoose from "mongoose"


const dbconnector = async (fastify , option) =>{

    
    try {
        await mongoose.connect('mongodb://localhost:27017/fastify')
          fastify.log.info("Database connected sucessfully");
    } catch (error) {
        fastify.log.error(error)
        process.exit(1)
    }
}

export default fp(dbconnector)