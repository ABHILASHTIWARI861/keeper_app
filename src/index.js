import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./header";
import Footer from "./footer";
import App1 from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <div className="container">
    <Header/>
    {/* <div className="content"> */}
    <App1/>  
    {/* </div> */}
    <Footer/>
    </div>
);
