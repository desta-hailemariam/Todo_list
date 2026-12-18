
import express from "express";
// create express app 
const app = express();
// define server  port 
const PORT = 3000;
app.get("/", (req,res) =>{
    res.send("Welcone to todo list server side");
});
//health check point 
app.get("/api/health",(req,res) =>{
    res.status(200).json({
        success:true,
        message:"server side for todo list app is working",
        status:"healthy"

    });
});
// star the server
app.listen(PORT,() =>{
    console.log(`server running http://localhost:${PORT}`);
});