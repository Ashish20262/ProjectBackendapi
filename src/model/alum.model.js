const mongoose = require('mongoose');

const alumSchema = new mongoose.Schema({
    name : {
        type : String,      
        required : true
    },
    music : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Music",
    }],
    admin : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    }
});

const AlumModel = mongoose.model("Alum", alumSchema);
module.exports = AlumModel