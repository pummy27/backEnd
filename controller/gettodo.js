const Todo=require("../models/Todo")

exports.gettodo= async(req, res)=>{
    try{
        const Todos= await Todo.find({});

        res.status(200).json({
            success:true,
            data:Todos,
            message:'entire data is fetch'
        })
    }
    catch(err){
        console.log("internal server error")
        console.error(err)
        res.status(500).json({
            success:false,
            data:'data is not get',
            message:'data is not fetch'
        })
    }
}

exports.getTodoById=async(req,res)=>{
    try{
        const id=req.params.id
        const todo=await Todo.findById({_id:id})
        if(!todo){
            res.status(404).json({
               success:false,
               message:'no data is found for given id' 
            })
        }

        res.status(200).json({
            success:true,
            data:todo,
            message:`Tdod ${id} successfully fetch`
        })
    }
    catch(err){
        console.error(err)
        res.status(500).json({
            success:false,
            error:err.message,
            message:'server error'
        })
    }
}