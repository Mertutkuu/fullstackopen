import { useState } from 'react'

const Header = ({text})=> <h2>{text}</h2>;
const Button = ({text, onClick}) => <button onClick={onClick}>{text}</button>
const Display = ({text, value}) => <p>{text} {value}</p>

const App = () => {

  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <Header text ="Give Feedback"/>
      <Button text = "good" onClick={()=>{setGood(good + 1)}}/>
      <Button text = "neutral" onClick={()=>{setNeutral(neutral + 1)}}/>
      <Button text = "bad" onClick={()=>{setBad(bad + 1)}}/>
      <Display text = "good" value = {good}/>
      <Display text = "neutral" value = {neutral}/>
      <Display text = "bad" value = {bad}/>
    </div>
  )
}

export default App