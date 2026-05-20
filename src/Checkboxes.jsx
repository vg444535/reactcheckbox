import { useState } from "react"

function Checkbox(){
    const [skills,setSkills]=useState([]);
     const handleskills=(event)=>{
        console.log(event.target.value,event.target.checked);
         if(event.target.checked){
              setSkills([...skills,event.target.value])//spread operator logic
              //👉 “Spread operator is mainly used in React to create copies of arrays and objects without modifying the original state.”
          }
          else{
            setSkills([...skills.filter((item)=>item!=event.target.value)]) //This line is used to remove an unchecked skill from the skills array in React state.filter() creates a new array by keeping only the items that match the condition.
          }
    }
    return(
        <div>
            <h1>select your skills</h1>
            <input type="checkbox" onChange={handleskills} id="checkbox" value="PHP" />
            <label htmlFor="checkbox">PHP</label>
             <hr />
            <input type="checkbox" onChange={handleskills}  id="check" value="java"/>
            <label htmlFor="check">java</label>
             <hr />
            <input type="checkbox"onChange={handleskills} id="box" value="js"/>
            <label htmlFor="box">js</label>
             <hr />
            <input type="checkbox" onChange={handleskills} id="boxes" value="Python"/>
            <label htmlFor="boxes">Python</label>

            <h1>{skills.toString()}</h1>
        </div>
    )
}
export default Checkbox