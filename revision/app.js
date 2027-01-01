const express=require('express')
const path=require('path')
const PORT=3000
const app=express()
app.use(express.json())
app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))


const usermodel=require('./user')

app.get('/',(req,res)=>{
res.render("home")
})

app.listen(PORT,(req,res)=>{
  console.log(`running on http://localhost:${PORT}`);
})