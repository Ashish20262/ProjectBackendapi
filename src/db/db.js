const mongoose = require("mongoose")
const dns = require("dns")

dns.setServers(["8.8.8.8", "8.8.4.4"])

async function ConnectDB() {
    try {
        await mongoose.connect(process.env.mongodb)
        console.log("Connect mongoose")
    } catch (err) {
        console.log("DB error:", err.message)
    }
}

module.exports = ConnectDB