const express = require("express")
const cors = require("cors")

const extractRoutes = require("./routes/extract")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/extract", extractRoutes)

app.get("/", (req, res) => {
  res.send("Backend running")
})

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
