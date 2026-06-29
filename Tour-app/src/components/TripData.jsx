import React from 'react';
import Props from 'react' ;
import './Trip.css' ;

export default function TripData(props){
    return(
        <>
        <div className="t-card">
            <div className="t-image">
                <img alt='img'  src={props.img}/>
            </div>
            <h4>{props.heading}</h4>
            <p>{props.text}</p>
        </div>
        </>
    )
}