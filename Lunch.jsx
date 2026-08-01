import './App.css';
function Lunch({setPage}){
    return(
        <div>
        <div className='Header'>
            <span className='right' onClick={()=>{setPage("Breakfast")}}>← Back</span>
            <h1>Lunch Menu</h1>
            <span className='left' onClick={()=>{setPage('Dinner')}}>Next →</span>
        </div>
        <div>
            <img className='imge' src='Background Food.png' alt="food"/>
        
        <div className='Container'>
           <div className='food'>
            <img src="Chola.png"  alt="food "></img>
            <h1>Chola Kulchha</h1>
            <p>Soft and fluffy kulchas served with spicy, tangy chickpeas cooked with authentic Indian spices.</p>
            <button>200.0</button>
           </div>
           <div className='food'>
            <img src="Pav.png"  alt="food "></img>
            <h1>Pav Bhaji</h1>
            <p>A popular Mumbai street food with buttery pav served alongside spicy, mashed vegetable curry full of flavors.</p>
            <button>150.0</button>
           </div>
           <div className='food'>
            <img src="burger.jpg"  alt="food"></img>
            <h1>Burger</h1>
            <p>A tasty and satisfying meal with a soft bun, juicy patty, fresh vegetables, cheese, and delicious sauces.</p>
            <button>150.0</button>
           </div>
           <div className='food'>
            <img src="pizza.jpg"  alt="food "></img>
            <h1>Pizza</h1>
            <p>A delicious Italian  with a crispy crust, melted cheese, and a variety of fresh vegetables and flavorful toppings.</p>
            <button>200.0</button>
           </div>
           <div className='food'>
            <img src="Nachos.png"  alt="food "></img>
            <h1>Nachos</h1>
            <p>Crispy tortilla chips topped with melted cheese, salsa, and delicious toppings for a perfect snack.</p>
            <button>190.0</button>
           </div>
           <div className='food'>
            <img src="Salad.jpg"  alt="food "></img>
            <h1>Salad</h1>
            <p>A healthy combination of fresh vegetables, fruits, and light dressing for a refreshing and nutritious meal.</p>
            <button>100.0</button>
           </div>
           <div className='food'>
            <img src="chowmin.jpg"  alt="food "></img>
            <h1>Chowmein</h1>
            <p>Stir-fried noodles cooked with crunchy vegetables, sauces, and aromatic spices for a flavorful street-style dish.</p>
            <button>150.0</button>
           </div>
        </div>
         </div>
       </div>
    )

}
export default Lunch;