
import mongoose from 'mongoose';


const taskSchema = new mongoose.Schema({
    name : {type :String , tolowercase: true , required:true},
    completed: {type :Boolean , required: true}
} ,
{
    timestamps:true,
    strict:true,
    strictQuery:"throw"
}
)

const TaskModal = mongoose.model("Task" , taskSchema)

export  default TaskModal;
