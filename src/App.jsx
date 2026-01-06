import React from "react";
import StudentList from "./components/StudentList";


class App extends React.Component {


  render(){
    return (
      <div>
        <h1>Student Management</h1>
        <StudentList />
      </div>
    )
  }
}


export default App