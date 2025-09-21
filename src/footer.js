import React from "react";
const date = new Date();
const year=date.getFullYear();
function footer(){
    return (
        <div className="footer">
            <p>copyright@{year}</p>
        </div>
    )
}
export default footer;