import React from "react";

function Notes(props){
    return (
    <div className="notes">
        <h1>{props.title}</h1>
        <p>{props.text}</p>
    </div>
    )
}
export default Notes;