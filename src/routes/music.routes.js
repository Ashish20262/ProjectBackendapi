const express = require('express');
// const router = require('./auth.routes');
const musicController = require('../controller/music.controller');
// const authMiddleware = require("../Middelware/authMiddleware")   
// const authMiddleware = require("../Middleware/authMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const router= express.Router();

const multer = require('multer');
const upload = multer({
    storage: multer.memoryStorage(), 
});


router.post("/upload", authMiddleware.authAdmin, upload.single("music"), musicController.createMusic)

router.post("/album", authMiddleware.authAdmin, musicController.createAlbum)

router.get("/", authMiddleware.authUser, musicController.getAllMusic)

router.get("/album", authMiddleware.authUser, musicController.getAllAlbum)

router.get("/album/:albumId", authMiddleware.authUser, musicController.getAlbumById)
module.exports = router;