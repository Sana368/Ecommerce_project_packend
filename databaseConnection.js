const mongoose = require ("mongoose");

connectionString = process.env.database;
mongoose.connect(connectionString ).then(()=>{
    console.log("database connected successfully");

})
.catch((err)=>{
    console.log("database connection failed");
    console.error(err);
})