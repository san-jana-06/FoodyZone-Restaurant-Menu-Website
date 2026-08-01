import './App.css'
function Home({setPage}){
    return(
        <div>
      <div className='header'
      > 
        <h1 className='headline'>
        F<span className='red'>o</span>
        <span className='red'>o</span>dyZ
        <span className='red'>o</span>ne
      </h1>
      <p className="tagline">
      Taste the Best • Fresh • Healthy • Fast
      </p>
      <div className="header-icons">
    <span className='icon'>🔔</span>
    <span className='icon'>👤</span>
  </div>
      <input className="search" placeholder='Search Food......' type="text" name="search"></input>
      <ul className='list'><li onClick={()=>setPage("All")}>All</li>
      <li onClick={()=>setPage("Breakfast")}>Breakfast</li>
      <li onClick={()=>setPage('Lunch')}>Lunch</li>
      <li onClick={()=>setPage('Dinner')}>Dinner</li></ul></div>
      <div className='container' >
        <img className='imag' src='Background Food.png' alt="food"/>
        <div className='boxes'><div className='box'>
          <img src="pizza.jpg"></img>
          <h1>Pizza</h1>
          <p>Loaded with fresh toppings and melted cheese for every bite.</p>
          <button>200.0</button>
        </div>
         <div className='box'>
          <img src="Pasta.jpg"></img>
          <h1>Pasta</h1>
          <p>Creamy Italian pasta cooked with delicious herbs and sauces.</p>
          <button>180.0</button>
        </div>
         <div className='box'>
          <img src="chowmin.jpg"></img>
          <h1>Chowmein</h1>
          <p>Stir-fried noodles tossed with crunchy vegetables and spices.</p>
          <button>150.0</button>
        </div>
         <div className='box'>
          <img src="Thali.jpg"></img>
          <h1>Thali</h1>
          <p>A complete Indian meal with rich and authentic flavors.</p>
          <button>220.0</button>
        </div>
         <div className='box'>
          <img src="Salad.jpg"></img>
          <h1>Salad</h1>
          <p>Fresh vegetables mixed with healthy and flavorful dressing.</p>
          <button>80.0</button>
        </div>
         <div className='box'>
          <img src="Desert.jpg"></img>
          <h1>Dessert </h1>
          <p>Sweet and delightful treats to end your meal perfectly.</p>
          <button>220.0</button>
        </div> <div className='chatbot' onClick={()=>setPage('Chatgpt')} > 💬Ask About Food</div>
        
        </div>
        
        
        
      </div>
    </div>
  )
}
  

export default Home;