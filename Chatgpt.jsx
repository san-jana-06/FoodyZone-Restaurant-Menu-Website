function Chatgpt({setpage}){
    return (
        <div >
            <div className="chat-header">
                <span onClick={()=>{setpage('Home')}}>← Back</span>
                <h3>🍔 Food Assistant</h3>
               
            </div>
            <div className="chat-body">
                <p> 👋Hi! Ask me about food.</p>
            </div>
            <img className="gpt" src="chatbot.png"></img>
            <input className="chat-input" type="text" placeholder="Type your question...."></input>
        </div>
    )
}
export default Chatgpt