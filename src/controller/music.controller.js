const MusicModel = require("../model/music.model")
const AlumModel = require("../model/alum.model")
// const authMiddleware = require("../middlewer/authMiddleware")
const {uploadfile} = require("../services/storage.service")
const jwt = require("jsonwebtoken")
async function createMusic(req, res){
  

// //    console.log(req.cookies)
// //    console.log(req.headers.cookie)

//    const  token = req.cookies.token
//     console.log(token,"token from cookie")
//     console.log(process.env.jwt_secret)
//    if(!token){
//     return res.status(401).json ({message : "Unauthorized"})
//    }

//    try {
//     const decoded = jwt.verify(token, process.env.jwt_secret)
//     console.log(decoded,"decoded token")
//     if(decoded.role !== "admin"){
//         return res.status(403).json({message : "you can not access is music"})
//     }
 

   const {title}= req.body
//    console.log(title,"music title")
//    console.log(req.file,"music file")
   const file = req.file
 
   if(!file){
    return res.status(400).json({message : "file is required"})
   }

   const result = await uploadfile(file.buffer.toString("base64"))

    const music = await MusicModel.create({     
        uri : result.url,
        title,
        // artist : decoded.id /// before middleware use
        artist : req.user.id // after middleware use 
    })
    res.status(201).json({
        message : "Music created successfully",
        music : {
            id : music._id,
            uri : music.uri,
            title : music.title,
            artist : music.artist
        }
    })
//       }
//     catch (error) { 
//         console.log(error)
//     return res.status(401).json({message : "Invalid token"})
//    }
// catch(error){
//    console.log(error.message)

//    return res.status(401).json({
//       message : "Invalid token"
//    })
// }
}

async function createAlbum(req, res){
    // const token = req.cookies.token
    // console.log(token)
    // if(!token){
    //     return res.status(401).json({message : "Unauthorized"})
    // }
    // try{
    //     const decoded = jwt.verify(token, process.env.jwt_secret)
    //     if(decoded.role !== "admin"){
    //         return res.status(403).json({message : "you can not access is music"})
    //     }
        const {name, music} = req.body
        const album = await AlumModel.create({
             name,
            // admin : decoded.id, /// before middleware use
            admin : req.user.id, // after middleware use
            music : music
        })
        res.status(201).json({
            message : "Album created successfully",
            album : {
                id : album._id,
                title : album.title,
                admin : album.admin,
                music : album.music
            }
        })
    // }
    // catch(error){
    //     console.log(error)
    //     return res.status(401).json({message : "Invalid token"})
    // }
}

async function getAllMusic(req,res){

    const music = await MusicModel.find()

    res.status(200).json ({
        message : "created successfully",
        music : music
    })
}

async function getAllAlbum(req,res){
    const album = await AlumModel.find()
    res.status(200).json ({
        message : "Albums fetched successfully",
        album : album
    })
}

async function getAlbumById(req,res){
    const {id} = req.params.albumId

    const album = await AlbumModel.findById(albumId)

    return res.status(200).json({
        message : "Album fetched successfully",
        album : album
    })


}




module.exports = {createMusic , createAlbum , getAllMusic, getAllAlbum, getAlbumById}   


