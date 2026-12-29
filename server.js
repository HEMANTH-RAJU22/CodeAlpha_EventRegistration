const express = require('express')
const db = require('mysql2')
require('dotenv').config()

const app = express()
app.use(express.json())


const database = db.createConnection({
    host:'localhost',
    user:'root',
    password:process.env.DB_PASSWORD,
    database:'event_registration'
})
database.connect((err)=>{
    if(err){
        console.log(err.message)
        return
    }
    console.log("Database connected successfully")
})
//get all events
app.get('/api/events',(req,res)=>{
    database.query('select * from events',(err,result)=>{
        if (err){
            return res.status(500).json({
                message:err.message
            })
        }
        res.json(result)

    })
})
//get event by id 
app.get('/api/events/:id',(req,res)=>{
    const id = req.params.id

    database.query('select * from events where id= ?',[id],(err,result)=>{
        if (err){
            return res.status(500).json({
                message:err.message
            })
        }
        if (result.length === 0){
            return res.send(404).json({
                message:"Event Not found"
            })
        }
        res.send(result[0])
    })
});

app.listen(3000,()=>{
    console.log("server is running on port 3000")

})