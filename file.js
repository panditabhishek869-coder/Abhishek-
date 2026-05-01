const express=require("express");
const app=express();
const jwt=require("jsonwebtoken");
app.use(express.json());

app.post("/login",(req,res)=>{
    const user={
        name:"Mradul",
        city:"kota",
        coaching:"Vibrant"
    };
    const token=jwt.sign(user,"mySecretKey");
    res.json({token});

});
function auth(req,res,next){
    const token=req.headers.authorization;
    if(!token){
        res.status(401).json({message:"token not found"});
    }
    try{
        const decoded=jwt.verify(token,"mySecretKey");
        req.user=decoded;
        next();
    }
    catch{
        res.status(401).json({message:"invalid token"});

    }
}


app.get("/dashboard",auth,(req,res)=>{
  res.send(`hello my name is ${req.user.name} and I am living in ${req.user.city} and I am studying in ${req.user.coaching}`);
});
app.listen(3000);
