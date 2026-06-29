import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Destination from '../components/Destination'
import Trip from '../components/Trip'
import HomeImg from '../assets/12.jpg'

export default function  Home (){

    return(
        <>
        <Navbar/>
        <Hero cName ="hero"
        heroImg ={HomeImg}
        title ="Your Journey Yur Story"
        text="Choose Your Favourite Destination "
        btnText="Travel Plan"
        url="/"
        btnClass ="show"
        />

        <Destination/>
        <Trip/>
        <Footer/>
        </>
    )
}