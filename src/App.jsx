
import Counter from './Counter'
import Batsman from './Batsman'
import './App.css'

function App() {
  
const handelClick= () =>
{
  alert('I am Clicked')
}

const handel5 =(num) =>{
  const newNum =num + 5;
  alert(newNum);
}
  return (
    <>
      
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handelClick}>Click Me</button>
      <button onClick={() => handel5(15)}>Click Me</button>
      
    </>
  )
}

export default App
