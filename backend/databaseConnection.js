// import mongoose

const mongoose = require('mongoose')


connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(()=>{
    console.log('mongoose connected succesfully');

    
}).catch((err)=>{
    console.log(`mongoose connection failed due to ${err}`);
    
})