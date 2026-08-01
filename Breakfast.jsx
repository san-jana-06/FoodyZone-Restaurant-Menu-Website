import './App.css';
function Breakfast({setPage}){
    return(
       <div>
        <div className='Header'>
            <span className='right' onClick={()=>{setPage('Home')}}>← Back</span>
            <h1>Breakfast Menu</h1>
            <span className='left'onClick={()=>setPage("Lunch")}>Next →</span>
        </div>
        <div className='cont'>
            <img className='img' src='Background Food.png' alt="food"/>
            <div className='Container'>
           
           <div className='food'>
            <img src="Sandwich.png"  alt="food"></img>
            <h1> Sandwich</h1>
            <p>Fresh bread filled with tasty vegetables, cheese, sauces, and flavorful ingredients for a quick meal.</p>
            
            <button>150.0</button>
           </div>
           <div className='food'>
            <img src="Poha.png"  alt="food"></img>
            <h1>Poha</h1>
            <p>A light and healthy breakfast made with flattened rice, fresh vegetables, peanuts, and aromatic Indian spices.</p>
            <button>100.0</button>
           </div>
           <div className='food'>
            <img src="Dosa.png"  alt="food "></img>
            <h1>Dosa</h1>
            <p>A crispy South Indian crepe made from rice and lentil batter, served with chutney and delicious sambar.</p>
            <button>180.0</button>
           </div>
           <div className='food'>
            <img src="Itli.png"  alt="food "></img>
            <h1>Itali Shambhar</h1>
            <p>Soft and fluffy steamed rice cakes served with flavorful chutney and hot sambar, a classic South Indian dish.</p>
            <button>200.0</button>
           </div>
           <div className='food'>
            <img src="upma.png"  alt="food "></img>
            <h1>Upma</h1>
            <p>A healthy and flavorful South Indian breakfast made with roasted semolina, vegetables, and aromatic spices.</p>
            <button>100.0</button>
           </div>
           <div className='food'>
            <img src="Eggs.png"  alt="food "></img>
            <h1>Boiled Eggs</h1>
            <p>Simple and protein-rich boiled eggs prepared perfectly for a healthy and nutritious snack.</p>
            <button>100.0</button>
           </div>
           <div className='food'>
            <img src="Chai.png"  alt="food "></img>
            <h1>Chai</h1>
            <p>A hot and refreshing beverage brewed with tea leaves, milk, and aromatic spices for a comforting experience.</p>
            <button>50.0</button>
           </div>
           <div className='food'>
            <img src="Coffee.png"  alt="food"></img>
            <h1> Coffee</h1>
            <p>Freshly brewed coffee with a rich aroma and smooth taste, perfect for a refreshing energy boost.</p>
            <button>70.0</button>
           </div>
           
        </div>
        
        </div>
       </div>
    )

}
export default Breakfast;