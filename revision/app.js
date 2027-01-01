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
app.get('/read',async (req,res)=>{
  let users=await usermodel.find()
res.render("read",{users})
})
app.post('/create',async (req,res)=>{
  let createduser=await usermodel.create({
    name:req.body.name,
    username:req.body.username,
    email:req.body.email
  })
  res.redirect('/')
})
app.get('/delete/:id',async (req,res)=>{
  let deleteuser=await usermodel.findOneAndDelete({
    _id:req.params.id
  })
  res.redirect('/read')
})
app.post('/edit/:id',async (req,res)=>{
  await usermodel.findByIdAndUpdate(
    req.params.id,
    {
      name:req.body.name,
      username:req.body.username,
      email:req.body.email
    },
    {new:true}
  )
  res.redirect('/read')
})
app.get('/edit/:id',(req,res)=>{
  res.render('edit',{id:req.params.id})
})

app.listen(PORT,(req,res)=>{
  console.log(`running on http://localhost:${PORT}`);
})