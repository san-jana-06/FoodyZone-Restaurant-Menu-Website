import './App.css';
function Dinner({setPage}){
    return(
        <div>
        <div className='Header'>
            <span className='right' onClick={()=>{setPage("Lunch")}}>← Back</span>
            <h1>Dinner Menu</h1>
            <span className='left' onClick={()=>{setPage("Home")}}>Next →</span>
        </div>
        <div>
            <img className='igm' src='Background Food.png' alt="food"/>
        
        <div className='Container'>
           <div className='food'>
            <img src=" Veg thali.jpg"  alt="food "></img>
            <h1>Veg Thali</h1>
            <p>A wholesome vegetarian platter packed with fresh vegetables, dal, roti, rice, and traditional Indian flavors.</p>
            <button>200.0</button>
           </div>
           <div className='food'>
            <img src="Punjabi.png"  alt="food "></img>
            <h1>Punjabi Thali</h1>
            <p>A rich and authentic Punjabi meal featuring delicious dishes like dal, sabzi, roti, rice, and special Punjabi flavors.</p>
            <button>220.0</button>
           </div>
           <div className='food'>
            <img src=" Thali.jpg"  alt="food "></img>
            <h1>Thali</h1>
            <p>A complete Indian meal served with a variety of dishes like roti, rice, dal, vegetables, salad, and sweets.</p>
            <button>150.0</button>
           </div>
           <div className='food'>
            <img src="icecreaam.png"  alt="food "></img>
            <h1>Ice Creame</h1>
            <p>A creamy and refreshing frozen dessert available in a variety of rich and delicious flavors.</p>
            <button>180.0</button>
           </div>
           
        </div>
        </div>
       </div>
    )

}
export default Dinner;