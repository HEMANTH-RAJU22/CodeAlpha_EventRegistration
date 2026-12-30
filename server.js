const express = require('express')
const db = require('mysql2')
require('dotenv').config()

const app = express()
app.use(express.json())

//Database Setup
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

//register for an event
app.post('/api/registrations',(req,res)=>{
    const {name,email,eventId} = req.body

    if (!name || !email || !eventId){
        return res.status(400).json({
            message:"The required data must be  filled properly"
        })
    }
    function register(userid){
        database.query('Insert into registrations(user_id,event_id)values(?,?)',[userid,eventId],(err,result)=>{
            if (err && err.code === 'ER_DUP_ENTRY'){
                return res.status(409).json({
                    message:"Already Registered"
                })
            }
            if (err){
                console.log(err.message)
                return res.status(500).json({
                    message:"Database Not Connected"
            })
            }
            res.status(201).json({
                message:"Registered Successful",
                registrationId : result.insertId
            })

        })
    }
    database.query('select * from events where id = ?',[eventId],(err,result)=>{
        if (err){
            return res.status(500).json({
                message:err.message
            })
        }
        if (result.length === 0){
            return res.status(404).json({
                message:"Event not found"
            })
        }
        database.query('select id from users where email = ?',[email],(err,result)=>{
                if (err){
                console.log(err.message)
                return res.status(500).json({
                    message:"Database Not Connected"
                })
                }
                if (result.length > 0){
                    return register(result[0].id)
                }
        database.query('Insert into users(name,email)values(?,?)',[name,email],(err,result)=>{
            if (err){
                console.log(err.message)
                return res.status(500).json({
                    message:"Database Not Connected"
                })
            }
            register(result.insertId)
    })
})
})
});
//get events by users
app.get('/api/users/:id/registrations',(req,res)=>{
    const id = req.params.id

    database.query('select r.id,e.title,e.event_date,e.location from registrations as r inner join events as e on r.event_id = e.id where r.user_id = ?',[id],(err,result)=>{
            if (err){
                console.log(err.message)
                return res.status(500).json({
                    message:"Database Not Connected"
                })
            }
            res.json(result)
    })
});
//delete the events
app.delete('/api/registrations/:id',(req,res)=>{
    const id = req.params.id

    database.query('delete from registrations where id = ?',[id],(err,result)=>{
            if (err){
                console.log(err.message)
                return res.status(500).json({
                    message:"Database Error"
                })
            }
            if (result.affectedRows === 0){
                return res.status(404).json({
                    message:"Registration Not Found"
                })
            }
            res.json({
                message:"Registration Cancelled"
            })
    })
});
app.listen(3000,()=>{
    console.log("server is running on port 3000")

})