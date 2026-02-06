import Norway from "../assets/images/Norway.jpg"
import Australia from "../assets/images/Australia.jpg"
import Bali from "../assets/images/Bali.jpg"
import BoraBora from "../assets/images/Bora-Bora.jpg"
import CostaRica from "../assets/images/CostaRica.jpg"
import cyprus from "../assets/images/Cyprus.jpg"
import France from "../assets/images/France.jpg"
import Hawaii from "../assets/images/Hawaii.jpg"
import Italy from "../assets/images/Italy.jpg"
import Russia from "../assets/images/Russia.jpg"
import Auroville from "../assets/images/Auroville.webp"
import Bellikkal from "../assets/images/Bellikkal.webp"
function ImageCard(props){
     return(
       
            <div style={{border:"1px solid black",
            textAlign:"center",
             margin:"15px",
             boxShadow:"0 4px 8px rgba(0,0,0,0.2)",
              background:"white",}}>
                <img src={props.img} alt={props.title} style={{width:"500px" ,height:"500px",padding:"10px",objectFit:"cover"}}/>
                <h1>{props.title}</h1>
                <div style={{fontSize:"20px"}}>
                    <p>{props.desc}</p>
                    <p>{props.country}</p>
                    <p>{props.rating}</p>
                    <p>{props.price}</p>
                    <p>{props.duration}</p>
                    <p>{props.bestSeason}</p>
                </div>
            </div>
        
     )
    
}
var galleryData = [

 {
   img: Norway,
   title: "Norway",
   desc: "Northern lights & fjords",
   country: "Norway",
   rating: 4.8,
   price: "₹1,50,000",
   duration: "5 Days",
   bestSeason: "Winter"
 },

 {
   img: Australia,
   title: "Australia",
   desc: "Beaches, wildlife & cities",
   country: "Australia",
   rating: 4.7,
   price: "₹1,40,000",
   duration: "6 Days",
   bestSeason: "Spring"
 },

 {
   img: Bali,
   title: "Bali",
   desc: "Tropical paradise",
   country: "Indonesia",
   rating: 4.6,
   price: "₹90,000",
   duration: "4 Days",
   bestSeason: "Summer"
 },

 {
   img: BoraBora,
   title: "Bora Bora",
   desc: "Luxury island escape",
   country: "French Polynesia",
   rating: 4.9,
   price: "₹1,80,000",
   duration: "5 Days",
   bestSeason: "Summer"
 },

 {
   img: CostaRica,
   title: "Costa Rica",
   desc: "Rainforests & adventure",
   country: "Costa Rica",
   rating: 4.5,
   price: "₹1,20,000",
   duration: "5 Days",
   bestSeason: "Dry Season"
 },

 {
   img: cyprus,
   title: "Cyprus",
   desc: "Mediterranean beauty",
   country: "Cyprus",
   rating: 4.4,
   price: "₹1,10,000",
   duration: "4 Days",
   bestSeason: "Spring"
 },

 {
   img: France,
   title: "France",
   desc: "Romantic cities & culture",
   country: "France",
   rating: 4.7,
   price: "₹1,35,000",
   duration: "5 Days",
   bestSeason: "Autumn"
 },

 {
   img: Hawaii,
   title: "Hawaii",
   desc: "Volcanoes & beaches",
   country: "USA",
   rating: 4.8,
   price: "₹1,60,000",
   duration: "6 Days",
   bestSeason: "Summer"
 },

 {
   img: Italy,
   title: "Italy",
   desc: "History, food & art",
   country: "Italy",
   rating: 4.7,
   price: "₹1,30,000",
   duration: "5 Days",
   bestSeason: "Spring"
 },

 {
   img: Russia,
   title: "Russia",
   desc: "Architecture & heritage",
   country: "Russia",
   rating: 4.3,
   price: "₹1,25,000",
   duration: "5 Days",
   bestSeason: "Winter"
 },

 {
  img: Auroville,
  title: "Auroville",
  desc: "Peaceful experimental township",
  country: "India",
  rating: 4.5,
  price: "₹25,000",
  duration: "2 Days",
  bestSeason: "November to February"
},

{
  img: Bellikkal,
  title: "Bellikkal",
  desc: "Scenic hill village in the Nilgiris",
  country: "India",
  rating: 4.4,
  price: "₹20,000",
  duration: "2 Days",
  bestSeason: "October to March"
},


];
function Gallery(){
    return(
      <div style={{display:"flex",
      flexWrap:"wrap",
      justifyContent:"center",
       background:"linear-gradient(to right, #8360c3, #2ebf91)"}}>
        {
           galleryData.map((items,index)=>(
                <ImageCard key={index} {...items}/>
           ))
        }
        
      </div>
      )
}
export default Gallery