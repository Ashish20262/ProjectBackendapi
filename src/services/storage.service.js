// const {ImageKit}= require("@imagekit/nodejs")

// const Imagekitclient = new ImageKit({
//     privateKey: process.env.Imagekit_private_key,
//     publicKey : process.env.Imagekit_public_key,
//     urlEndpoint : process.env.Imagekit_url_endpoint
// })

// async function uploadfile(file){
//     const result = await Imagekitclient.files.upload({
//         file,
//         fileName : "music_" + Date.now(),
//         folder : "learning backend min project"
//     })
//     return result;
// }

// module.exports = {uploadfile}

const { ImageKit } = require("@imagekit/nodejs")

const Imagekitclient = new ImageKit({
    publicKey : process.env.Imagekit_public_key,
    privateKey : process.env.Imagekit_private_key,
    urlEndpoint : process.env.Imagekit_url_endpoint
})

async function uploadfile(file){

    const result = await Imagekitclient.files.upload({
        file,
        fileName : "music_" + Date.now() + ".mp3",
        folder : "/learning-backend-mini-project"
    })

    return result
}

module.exports = { uploadfile }