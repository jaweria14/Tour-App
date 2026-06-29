import React, { Component } from 'react';

import './Destination.css';



class DestinationData extends Component{
    render(){
        return(
            <div className={this.props.cName}>
                      <div className="des-text">
                          <h2>{this.props.title}</h2>
                          <p>{this.props.text}</p>
                      </div>
          
                      <div className="img">
                          <img alt="img" src= {this.props.img1}/>
                           <img alt="img" src= {this.props.img2}/>
                      </div>
                   </div>

        )
    }


}
export default DestinationData 