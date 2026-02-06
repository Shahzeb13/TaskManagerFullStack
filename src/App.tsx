

import React from 'react';
import './App.css'
import ToDo from './Components/Todo/Todo';

// type SearchBarProps = {
//   tasks: taskType[],
//   setTasks: React.Dispatch<React.SetStateAction<taskType[]>>;
// }


// type disabledState ={
//   disabled: Boolean,
//   setDisabled: React.Dispatch<React.SetStateAction<Boolean>>;
// }

// do not type the setter unless ypu want to send both state and stter as props 
// ts can infer type with values



// type taskType = {
//   name:string, 
//   completed: boolean;
// }






function App() {



  return React.createElement(
    React.Fragment,
    null,
    React.createElement(ToDo, null)

  )




}
// console.log(React.createElement(App))

export default App
