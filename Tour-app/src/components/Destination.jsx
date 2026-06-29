import React from 'react';
import './Destination.css';
import DestinationData from './DestinationData';
import Mountain1 from '../assets/1.jpg';
import Mountain2 from '../assets/2.jpg';
import Mountain3 from '../assets/3.jpg';
import Mountain4 from '../assets/4.jpg';

export default function Destination(){

    return(
     <>
     <div className="destination">
         <h1>Popular Destinations</h1>
         <p>Tours give you teh oppurtunity to see the World !</p>

         <DestinationData cName="first-des"
           title ="Hunza Valley, Pakistan"
           text="Nestled among the majestic Karakoram Mountains, Hunza Valley is one of Pakistan's most breathtaking travel destinations. Surrounded by snow-capped peaks, crystal-clear rivers, and lush green landscapes, it offers an unforgettable experience for every traveler. Explore historic forts, enjoy panoramic mountain views, and immerse yourself in the region's rich culture and warm hospitality. Whether you're seeking adventure, photography, or a peaceful escape, Hunza Valley is a destination you'll never forget."
           img1={Mountain1}
           img2={Mountain2}
         />
         {/* second */}

            <DestinationData cName="first-des-reverse"
           title ="Skardu, Gilgit-Baltistan"
           text="Skardu is a paradise for nature lovers and adventure seekers, famous for its stunning lakes, towering mountains, and scenic valleys. From the turquoise waters of Shangrila Lake to the breathtaking Deosai National Park, every corner of Skardu offers spectacular views. Whether you're trekking, camping, or simply enjoying the peaceful surroundings, Skardu promises an unforgettable journey into the heart of Pakistan's natural beauty."
           img1={Mountain3}
           img2={Mountain4}
         />
        
     </div>
     </>
    )
  
    

}