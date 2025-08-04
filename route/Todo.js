const express = require('express')
const router=express.Router()
const {createtodo}=require('../controller/createtodo')
const {gettodo, getTodoById}=require('../controller/gettodo')
const {UpdateTodo}=require('../controller/UpdateTodo-clean')
const { DeleteTodo } = require('../controller/DeleteTodo')


router.post("/createtodo", createtodo)
router.get("/gettodos", gettodo);
router.get("/gettodos/:id", getTodoById);
router.put("/updatetodo/:id", UpdateTodo)
router.delete("/deletetodo/:id", DeleteTodo)

module.exports = router;
