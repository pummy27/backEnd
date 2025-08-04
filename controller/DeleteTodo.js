const Todo=require('../models/Todo')

exports.DeleteTodo=async(req, res)=>{
    try{
        const {id}=req.params;
        await Todo.findByIdAndDelete(id)
        res.status(200).json({
            success:true,
            message:'data is delted successfully'
        })
    }
    catch(err){
            console.error(err)
            res.status(500).json({
                success:false,
                message:'data is not fetch for delete'
            })
    }
}