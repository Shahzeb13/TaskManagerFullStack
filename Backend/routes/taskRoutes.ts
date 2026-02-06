import express from 'express';
const taskRoutes = express.Router();
import {createTask , deleteTask , getTasks , updateTask } from '../controllers/taskController'

//crud for to do app!
taskRoutes.post("/create" , createTask);
taskRoutes.delete("/delete/:id" , deleteTask);
taskRoutes.get("/get" ,  getTasks);
taskRoutes.get('/update' , updateTask);

export default taskRoutes;