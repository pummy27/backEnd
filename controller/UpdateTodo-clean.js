const Todo=require('../models/Todo')

exports.UpdateTodo=async(req, res)=>{
    try{
        const {id}=req.params;
        const {title, description}=req.body;
        const Todos=await Todo.findByIdAndUpdate(
            {_id:id},
            {title, description, updatedAt:Date.now()}
        )

        res.status(200).json(
           { success:true,
            data:Todos,
            message:"data is updated successfully"}
        )

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            success:false,
            error:err,
            message:"your data is not update"
        })
    }
}