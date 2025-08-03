const mongoose=require('mongoose')

const itemSchema = new mongoose.Schema({
    image: { type: String },
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    validity:{type:Date,required:true}
})

module.exports = mongoose.model("item", itemSchema);