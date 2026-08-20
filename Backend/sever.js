import express from "express"
let app = express()

app.use(cors())
app.use(express.json())








app.listen(5000,function(){
    console.log("sever is runing on port 5000")
})