const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');




env.config();
const app = express(); //express app object

//configuring body parser
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

app.get('/home',(req,res)=>{
    console.log("hitting /home");
    
    return res.json({
        success: true,
        message: 'fetched home'
    });
});

app.listen(process.env.PORT,async()=>{
    console.log("server started on port 3000");
    


try{
    await mongoose.connect(process.env.DB_URL);
    console.log("Successfully coonected to mongo");
}catch(err){
    console.log("Not able to connect to mongodb" , err);
    
}
});

