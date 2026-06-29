import React from 'react';
import { Component } from 'react';
import {Link} from 'react-router-dom' ;
import  './Navbar.css';
import {NavLinks} from './NavLinks';



class Navbar extends Component{
    state ={clicked : false};
    handleClick =()=>{
        this.setState({clicked : !this.state.clicked})
    }
    render(){
       return(
         <>
   <nav className="Navbar">
   <h1 className="NavbarLogo">Trippy</h1>
   {/* respoinsive icons  */}
   <div className="menu-icons" onClick={this.handleClick}>
    <i className={this.state.clicked ? 'fas fa-bars' : 'fas fa-times'}></i>
    <i className=''></i>
   </div>

   <ul className={this.state.clicked ? 'nav-menu active' : 'nav-menu'}>
    {NavLinks.map((items,index)=>{
        return( 
            
    <li key={index} className={items.cName}>
    <Link to={items.url}><i className={items.icon}></i>{items.title}</Link>
    </li>)
    })}
  
   </ul>
   <button className='menuBtn'>Signup </button>
   </nav>
    </>

    )
    }
  
   

}
export default Navbar 