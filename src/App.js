import Gallery from "./components/Gallery";
function App(){
    return(
        <div>
      <h1 style={{fontSize:"50px", 
      margin:"20px",
      background:"linear-gradient(to right,#2193b0,#6dd5ed)",
  WebkitBackgroundClip:"text",
  color:"transparent"
      }}>Travel Gallery</h1>
      <Gallery />
    </div>
    )
}
export default App