const mongoose = require("mongoose")

const adminSchema = new mongoose.Schema({
    uri : {
        type : String,
        required : true,
    },
    title : { 
        type : String, 
        required : true,
    },
    artist : {
        type :  mongoose.Schema.Types.ObjectId,
        required : true,
        ref : "User" 
    }
    // album : {
    //     type : String,
    //     required : true,
    // },
    // genre : {   
    //     type : String,
    //     required : true,
    // },
    // releaseDate : {
    //     type : Date,

    // }
})
const MusicModel = mongoose.model("Music", adminSchema)
module.exports = MusicModel