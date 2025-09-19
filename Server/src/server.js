const dotenv=require('dotenv');
dotenv.config();
const authRoute=require('./routes/auth.route.js')
const messageRoute=require('./routes/message.route.js')
const express=require('express');
const app=express();
const PORT=process.env.PORT||3000;
app.use('/api/auth',authRoute);
app.use('/api/message',messageRoute);

app.listen(PORT,()=>{
    console.log(`server start ${PORT}`)
});