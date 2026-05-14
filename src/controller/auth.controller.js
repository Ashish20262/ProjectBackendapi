const userModel = require("../model/user.model")
const jwt = require("jsonwebtoken")

const bcryptjs = require("bcryptjs")// password hashing library

async function registerUser(req, res) {
    
        const { username, email, password, role = "user" } = req.body
        const isUserAlreadyExist = await userModel.findOne({
            $or: [
                { username },
                { email } ]
        })
        if (isUserAlreadyExist) {
            return res.status(400).json({
                message : "User already exist"
            })
        }

        const hash = await bcryptjs.hash(password, 10)
        const user = await userModel.create({
            username,
            email,
            password : hash,
            role ,
        })

        const token = jwt.sign({ id : user._id, role : user.role }, process.env.jwt_secret)


        res.cookie("token", token)

        res.status(201).json({
            message : "User registered successfully",
            user : {
                id : user._id,
                username : user.username,
                email : user.email,
                role : user.role
            }           
        })
    }

    async function loginUser(req, res) {

        
        const {username, email, password } = req.body
        const user = await userModel.findOne({
            $or : [
                { username },
                { email }]
       })

        if (!user) {
            return res.status(400).json({
                message : "Invalid credentials"
            })
        }

        const isPasswordValid = await bcryptjs.compare(password, user.password)
        console.log(password)
// console.log(password)
// console.log(user.password)

// console.log(isPasswordValid)

// const isPasswordValid = await bcryptjs.compare(
//     password,
//     user.password
// )

// console.log(isPasswordValid)
        if (!isPasswordValid) {
            return res.status(400).json({
                message : "Invalid credentials"
            })
        }

        const token = jwt.sign({ id : user._id, role : user.role }, process.env.jwt_secret)
        res.cookie("token", token)

        res.status(200).json({
            message : "User logged in successfully",
            user : {
                id : user._id,
                username : user.username,
                email : user.email,
                role : user.role
            }           
        })
    }

    async function logoutUser(req, res) {
        // const token = req.cookies.token
        res.clearCookie("token")
        res.status(200).json({
            message : "User logged out successfully"
        })
    }


    module.exports = {registerUser, loginUser, logoutUser}   