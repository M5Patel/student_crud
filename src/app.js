
// crud opration with express js 
const express = require("express")


const app = express()

app.use(express.json())

//temorary data store for notes
const notes = []


app.post("/notes",(req,res)=>{
    notes.push(req.body)

    res.status(201).json({"message": "Notes Create sucessfully"})
})

app.get("/notes",(req,res)=>{
    res.status(200).json({
        message:"notes fetch sucessfully",
        notes : notes
    })
})

app.patch("/notes/:index", (req, res) => {
    const index = req.params.index;

    notes[index] = req.body;

    res.json({
        message: "Note updated successfully",
        notes
    });
});

app.delete("/notes/:index", (req, res) => {
    const index = req.params.index;

    notes.splice(index, 1);

    res.json({
        message: "Note deleted successfully",
        notes
    });
});

module.exports = app
