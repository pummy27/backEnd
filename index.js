const express=require('express')
const app=express()

require('dotenv').config()
const port = process.env.PORT || 4000;


app.use(express.json())

const todoRoutes = require('./route/Todo');


app.use('/api/v1', todoRoutes)



const dbconnect =require("./config/database")
dbconnect();

app.get("/", (req, res) => {
  res.send(`<h1>Welcome to home page</h1>`);
});

app.listen(3001, ()=>{
    console.log(`server started successfully at ${port}`)
})
