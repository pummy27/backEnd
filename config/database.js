const mongoose=require("mongoose")

require("dotenv").config();


const dbconnect=()=>{
       mongoose.connect(process.env.DATABASE_URL)

        .then(()=>console.log("Databse connected succesefully"))
        .catch((error)=>
        {console.log("Database connection is fail")
        console.error(error.message)
        process.exit(1)}
        )
}

module.exports= dbconnect;

