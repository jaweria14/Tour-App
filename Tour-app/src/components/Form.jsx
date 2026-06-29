import React from "react";
import './Form.css' ;

export default function Form(){
    return(
    <>
    <div className="form-container">
        <h1>Send Us A Message!</h1>
        <form>
            <input placeholder="Name"/>
            <input placeholder="Email"/>
            <input placeholder="Subject"/>
            <textarea placeholder="Message" rows="4" cols="15"></textarea>
            <button>Send Message</button>
        </form>
    </div>
    </>
    )
}