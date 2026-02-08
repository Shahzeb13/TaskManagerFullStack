import React, { useEffect } from "react";
import SearchBar from "../SearchBar/SearchBar";
import styles from "./todo.module.css";
import api from "../../apis/axios";
import axios from "axios";

interface taskType {
  _id : string,
    name: string,
    completed: boolean
}




function ToDo() {

    console.log("Todo parent Rendered")
    // tell react/typescript that tasks is an array of object of type taskType
    const [tasks, setTasks] = React.useState<taskType[]>([]);
     const [isTaskEmpty , setisTaskEmpty] = React.useState<boolean>(true);
    // const [isCompleted , setisCompleted] = React.useState<boolean>(false);
    // var tasks: string[] = array[0];
    // var setTasks: React.Dispatch<React.SetStateAction<string[]>> = array[1];
    const [IsUpdate , setisUpdate] = React.useState<boolean>(false);
    const [updatedInput , setUpdatedInput] = React.useState<string>("")
  
    const [loading , setLoading ] = React.useState<boolean>(false);
    const [error , setError] = React.useState<string>("");
  
  
    
    const checkTask = () =>{
      if (tasks.length !== 0){
        setisTaskEmpty(false);
  
      }
      else{ 
        setisTaskEmpty(true);
      }
    }

  async function fetchTasks() {
    try {
      const response = await api.get("/tasks/get");
      setTasks(response.data.tasks || []);
      console.log("Tasks Retrieved Successfully");
      console.log(response);
      // cons
    }
    catch(err: unknown){
      if(axios.isAxiosError(err)){
        // console.log("Error object structure");
        // console.log(err);
      if(err.response){
        console.error("Server Error", err.response.data);
        setError(err.response.data.message);
      }
      else if (err.request){
        console.log("Response couldn't be recieved due to Server Error");
        console.error(err.request);
        setError("Request Sent but No Response recieved from Server");
      
      }
      else{
        console.error(err.message);
        setError(err.message);
      }
  console.error(err.config);
  }}
      finally{
        setLoading(false);
      }
    
    
    }
  React.useEffect( () => {
    setLoading(true);
    
    fetchTasks();
  
  }, []);
   
  // useEffect(() => {
  //     localStorage.setItem("tasks" , JSON.stringify(tasks));
  
  //   } ,[tasks])
  
      React.useEffect(() => {
      checkTask()
    } , [tasks])
  
  
    async function deleteTask(taskId: string) {
      // var newTasks = tasks.filter((_, i) => {
      //   return i != index;
      // });
  
      // setTasks(newTasks);

      try{
        const response = await api.delete(`/tasks/delete/${taskId}` )
      
        setTasks(response.data.tasks|| []);
        console.log("Response Recievied Successfully");

      }
      catch(err : unknown){
        if(axios.isAxiosError(err)){
          if(err.response){
            console.error(err.response.data.message);
            setError(err.response.data.message);
          }

          else if(err.request){
            console.error("Request Was Sent but no response was recieved from the Server");
            console.error(err.request)
            setError("Request Was Sent but no Repsonse was recieved from the Server");

          }
          else{
            console.error("Error" , err.message);
            setError("err.message");
          }
          console.error(err.config);
        }
      }
    }
  
    function completed(task: taskType , id: string){
      if(task.completed === false){
        setTasks((prev) => {
  
        const withoutDeleted = prev.filter((prev) => prev._id !==id ) 
          return (
          [
            ...withoutDeleted , {_id: task._id , name: task.name , completed: true}
          ]
          )
        })
      }
      else if(task.completed === true){
        setTasks((prev) => {
          const withoutDeleted = prev.filter((prev) => prev._id !==id);
  
          return (
            [
  
              ...withoutDeleted , {_id : task._id, name: task.name , completed: false}
            ]
          )
  
        })
      }
    }
  
  
  
    function updateTask(index:number){
      if(!IsUpdate){
         setisUpdate(true);
  
      }
      else{
        setisUpdate(false);
        setTasks(prev =>
          prev.map((task, i) =>
            i === index ? { ...task, name: updatedInput } : task
          )
        );
        
      }
     
      alert(updatedInput);
      alert("Update funcitons in construciton");
      
    }
  
  
  
    if (loading){
      return React.createElement("h1",
        null,
        "Loading ..."
      )
    }

    if(error){
      return React.createElement("h1" ,
        null,
        error
      )
    }
    return React.createElement(
      "div",
      { className: styles.container },
      React.createElement(SearchBar, { tasks: tasks, setTasks: setTasks }),
      React.createElement(
        "div",
        { className: styles.listSection },
        isTaskEmpty
          ? React.createElement("h3", { className: styles.emptyState }, "No Task Yet!!!")
          : React.createElement(
              "ul",
              { className: styles.taskList },
              tasks.map((task ,index) => {
                return React.createElement(
                  "div",
                  { key: task._id, className: styles.taskItem },
                  task.completed
                    ? React.createElement("del", {
                        className: `${styles.taskText} ${styles.taskTextCompleted}`,
                        onClick: () => completed(task , task._id.toString() ),
                      }, task.name)
                    : React.createElement("li", {
                        className: styles.taskText,
                        onClick: () => completed(task, task._id.toString()),
                      }, task.name),
                  React.createElement(
                    "div",
                    { className: styles.actions },
                    IsUpdate
                      ? React.createElement(
                          "div",
                          { className: styles.editForm },
                          React.createElement("input", {
                            className: styles.taskInput,
                            placeholder: "Type to Update",
                            onChange: (e) => setUpdatedInput(e.target.value),
                          }),
                          React.createElement("button", {
                            className: `${styles.btn} ${styles.btnUpdate}`,
                            onClick: () => updateTask(index),
                          }, "Update")
                        )
                      : React.createElement("button", {
                          className: `${styles.btn} ${styles.btnEdit}`,
                          onClick: () => updateTask(index),
                        }, "Edit"),
                    React.createElement("button", {
                      className: `${styles.btn} ${styles.btnDelete}`,
                      onClick: () => deleteTask(task._id.toString()),
                    }, "Delete")
                  )
                );
              })
            )
      )
    );
      
  
  
  
  
  }

  export default ToDo;