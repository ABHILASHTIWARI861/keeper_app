import React from "react";
import details from "./component";
import Notes from "./notes";

function App1(){
    return (
    details.map(props=>{
    return (
    <Notes
    key={props.key}
    title={props.title}
    text={props.text}
    />
    )
    })
    )
}


export default App1;