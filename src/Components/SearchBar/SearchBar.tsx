import React from "react";
import styles from "./searchbar.module.css";
import api from "../../apis/axios";
import axios from "axios";

interface taskType {
  _id: string,
    name: string,
    completed: boolean
}
type SearchBarProps = {
    tasks:taskType[],
    setTasks:React.Dispatch<React.SetStateAction<taskType[]>>;

}

function SearchBar(props: SearchBarProps) {
    console.log("search bar rendered")
    var tasks: taskType[] = props.tasks;
    var setTasks: React.Dispatch<React.SetStateAction<taskType[]>> = props.setTasks;
  
    var [input, setInput] = React.useState("");
    const [disabled , setDisabled ] = React.useState<boolean>(false);
  
    const [loading , setLoading ]  = React.useState<boolean>(false);
    const [error , setError]  = React.useState<string | null>("")
   
  
  
    
  
    const validate = () => {
      if (input.trim().length === 0){
        setDisabled(true);
      }
      else{
        setDisabled(false);
      }
    }
  
   
  
    React.useEffect(() => {
       validate();
    }, [input])
  
    console.log(tasks);
  
    
  
  async function add()  {
      const task:taskType = {
        name: input,
        completed: false
      }
  
     

        try{
          setLoading(true);
          
          const response = await api.post('/tasks/create' , {
            task
          });
          console.log("Logging response data for create route");
          console.log(response.data);
           setTasks((prev) => [...prev, task]);
          alert(response.data.message);
      setInput("");


        }
        catch(err: unknown){
          if(axios.isAxiosError(err)){
          if(err.response){
            console.error("Server Error", err.response.data);
            setError(err.response.data.message);
          }
          else if (err.request){
            console.error("No Response Recieved from Server");
            setError("No Response Recieved from Server")
          }
          else{
            console.error("Axios Config Error");
            setError("Axios Config Error");
          }}}
          finally{
            setLoading(false);
          }    // alert("task added to tasks array")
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
      React.createElement("div", { className: styles.form },
        React.createElement("input", {
          type: "text",
          className: styles.input,
          placeholder: "What needs to be done?",
          value: input,
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
            setInput(e.target.value);
          },
        }),
        React.createElement("button", {
          className: styles.btn,
          onClick: add,
          disabled: disabled,
        }, "Add Task")
      )
    );
  }


  export default SearchBar;