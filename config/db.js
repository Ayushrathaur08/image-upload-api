const mongoose = require('mongoose')

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Db Connected Succesfully");
        
    } catch (e) {
        console.error("Error in connecting db",e)
    }
}

module.exports=dbConnect