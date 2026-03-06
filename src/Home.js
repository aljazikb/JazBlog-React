import { useState } from "react";

const Home = () => {
    const [name,setName]=useState("jaz")
    const [num,setNum]=useState(10)

    const handleClick=()=>{
       setNum(300)
    }
   
    return ( 
        <div className="home">
            <h2>Homepage</h2>
            <p>{num}</p>
            <button onClick={handleClick}>Click me</button>
            
        </div>
     );
}
 
export default Home;