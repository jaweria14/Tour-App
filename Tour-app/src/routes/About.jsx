import React from 'react'
import '../components/Hero.css' ;
import Hero from '../components/Hero'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
 import AboutUs from '../components/AboutUs';
import AboutImg from '../assets/night.jpg'
export default function  About(){

    return(
        <>
           <Navbar/>
        <Hero cName ="hero-mid"
        heroImg ={AboutImg}
        title ="About"
        
        btnClass ="hide"
        />
      <AboutUs/>
          <Footer/>
        </>
        
    )
}