import { useState } from "react"
import Checkbox from "./Checkboxes"
function App(){
  const [gender,setGender]=useState('female');
  const[city,setCity]=useState('delhi');
  return(
    <div>
          <Checkbox />
          <h1>Selelct Gender</h1>
          <input type="radio"  onChange={(event)=>setGender(event.target.value)} name="gender" value="male" checked={gender=='male'} id="male" />
          <label htmlFor="male">Male</label>
          {/* 🔹 Why name is important in radio buttons

Radio buttons work like:

👉 “Select only ONE option from a group.”

The name tells the browser:

👉 “These radio buttons belong to the same group.” */}
          <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value="female" checked={gender=='female'} id="female" />
          <label htmlFor="female">Female</label>
          <h2>selected gender:{gender}</h2>
          <br /><br /><br />
          <h2>selelct city</h2>
          <select onChange={(event)=>setCity(event.target.value)} defaultValue={"delhi"}>
            <option value="noida">Noida</option>
            <option value="gurgaon">Gurgaon</option>
            <option value="delhi">Delhi</option>
          </select>
          <h1>slected city:{city}</h1>
    </div>
  )
}
export default App