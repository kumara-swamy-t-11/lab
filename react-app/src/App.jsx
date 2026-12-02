import React from "react";

function Student(props) {
  return (
    <div>
      <h2>Student Details</h2>
      <h3>Name: {props.name}</h3>
      <p>Course: {props.course}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Student name="Kumar" course="MCA" />
      <Student name="Rahul" course="BCA" />
    </div>
  );
}

export default App;