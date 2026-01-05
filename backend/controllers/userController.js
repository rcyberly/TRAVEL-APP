const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET||"defaultSecretKey";
// here i will create a new user which is Admin Only

exports.createUser = async (req,res)=>{
    const {username,password,role} = req.body;
    if(!username || !password || !role){
        res.status(201).json({error:true,message:"Missing Fields"});
    }

    try{
        const hashPassword = await bcrypt.hash(password,10);
        const query = "INSERT INTO users(username,password,role) VALUES(?,?,?)";
        db.query([username,hashPassword,role],(err)=>{
            if(err)es.status(201).json({error:true ,message:"DB Error"});
            res.status(201).json({error:false,message:"User Created"});

            
        });
    
    }catch (error){
            res.status(500).json({error: true, message:error.message});
        }


    };

    // here i will update user role for ADMIN ONLY 

    exports.updateUserRole = (req,res) =>{
        const {id, role} = req.body;
        if(!id,!role){
            res.status(400).json({error:true,message:"Missing Fields"});
        }

        const query = "UPDATE users SET role = ? WHERE id = ?";
        db.query(query,[role,id],(err,results)=>{
            if(err)return res.status(500).json({error:true,message:"DB Error"});
            res.json({error:false,message:"Role Updated"});
        });
    };

    exports.deleteUser = (req,res)=>{
        const {id} = req.params;
        db.query("DELETE FROM USER WHERE ID = ?",[id],(err)=>{
            if(err) return res.status(500).json({err:true,message:"DB Error"});
        })
    }
