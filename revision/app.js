const express=require('express')
const PORT=3000
const app=express()
const usermodel=require('./user')
app.get('/',(req,res)=>{
res.send("hii")
})

app.get('/create', async (req,res)=>{
let a=await usermodel.create({
  name:"firoz",
  email:"firozz@35",
  username:"firozz_07"
})
res.send(a)
})
app.listen(PORT,(req,res)=>{
  console.log(`running on http://localhost:${PORT}`);
})