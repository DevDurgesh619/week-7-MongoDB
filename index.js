const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const JWT_SECRET ="mujeshadinahikarni";
const {z} = require("zod")
mongoose.connect("mongodb+srv://patidardurgesh3399:Duggu_619@cluster0.6zonmuf.mongodb.net/todo-dp-3")
const app = express();
const {UserModel,TodoModel }= require("./db")
app.use(express.json());

app.post("/signup",async (req,res)=>{
    const requirebody = z.object({
        email:z.string().min(3).max(100).email(),
        passworda:z.string().min(3).max(30),
        name:z.string().min(3).max(100)
    })
    const parseData = requirebody.parse(req.body);
    const parseDataWithSucess = requirebody.safeparse(req.body);
    if(!parseDataWithSucess.success){
        res.json({
            msg:"incorrect formate"
        })
    }
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
    let errorthrown = false;
    try{
        const hashedpassword =await bcrypt.hash(password,5)
        await UserModel.create({
            email:email,
            password:hashedpassword,
            name:name
        })
    }
    catch(e){
        res.json({
            msg:"user exist already"
        })
        errorthrown= true
    }
    if(!errorthrown){
        res.json({
        msg:"youre logged in"
    })
    }
    

})


app.post("/signin",async(req,res)=>{
    const email = req.body.email;
    const password = req.body.password;
    const response = await UserModel.findOne({
        email:email
        
    })
    const passwordmatch =await  bcrypt.compare(password,response.password);
    if (!response){
        res.status(403).json({
            msg:"user does not exists"
        })
    }
    if(passwordmatch){
        const token = jwt.sign({
             id: response._id
        },JWT_SECRET)
        res.json({
            token:token
        })
    }else{
        res.status(403).json({
            msg:"incorrect information"
        })
    }
    

})
app.post("/todo",(req,res)=>{

})
app.get("/todos",(req,res)=>{

})
app.listen(3000);