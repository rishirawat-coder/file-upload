const express = require("express")
const app = express()

const multer = require("multer")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Multer setup
const upload = multer({ dest: "upload/" })

// Upload route
app.post("/upload", upload.single("myfile"), (req, res) => {
    res.json({
        message: "Your file is uploaded successfully!",
        fileDetails: req.file,
    })
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})
