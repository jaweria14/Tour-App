import React from 'react'
import '../components/Hero.css' ;
import Hero from '../components/Hero'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer'
import Form from '../components/Form';
import ContactImg from '../assets/10.jpg'
export default function  Contact(){

    return(
        <>
       <Navbar/>
        <Hero cName ="hero-mid"
        heroImg ={ContactImg}
        title ="Contact"
        
        btnClass ="hide"
        />
        <Form/>
              <Footer/>
        </>
    )
}