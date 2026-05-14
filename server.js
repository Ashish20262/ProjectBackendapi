require('dotenv').config()

const app = require("./src/app")
const ConnectDB = require("./src/db/db")

ConnectDB()

app.listen(3500, () => {
    console.log("server is connect on port 3500")
})