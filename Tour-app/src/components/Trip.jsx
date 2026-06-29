import React from 'react';
import './Trip.css' ;
import TripData from './TripData';
import Trip1 from '../assets/5.jpg';
import Trip2 from '../assets/8.jpg';
import Trip3 from '../assets/6.jpg';

export default function Trip (){
    return(
        <>
       <div className="trip">
        <h1>Recent Trips </h1>
         <p>You can discover the unique destination from the Google maps</p>
      
      <div className="trip-card">
        <TripData img={Trip1} 
          heading= "Hunza Valley, Pakistan"
          text="Experience the breathtaking beauty of Hunza Valley, where majestic mountains, crystal-clear rivers, and historic forts create the perfect destination for adventure and relaxation. Discover local culture, scenic landscapes, and unforgettable memories" />

           <TripData img={Trip2} 
          heading= "Skardu, Gilgit-Baltistan"
          text="Explore the stunning landscapes of Skardu, home to turquoise lakes, towering peaks, and peaceful valleys. Whether you're hiking, camping, or sightseeing, Skardu offers an unforgettable escape into nature.Skardu offers an unforgettable escape into nature" />

           <TripData img={Trip3} 
          heading= "Fairy Meadows"
          text="Escape to the breathtaking Fairy Meadows, one of Pakistan's most iconic destinations. Surrounded by lush green meadows and spectacular views of Nanga Parbat, it's the perfect place for trekking, camping, and enjoying the beauty of nature and teh lively moments" />

      </div>
       </div>


        </>
    )
}