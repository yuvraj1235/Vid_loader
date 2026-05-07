const express = require("express")

const router = express.Router()

const {
  extractVideo,
} = require("../controllers/extractController")

router.post("/", extractVideo)

module.exports = router
