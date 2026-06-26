import { Board } from "./components/Board"


export function Square(){
  return <button className="square">X</button>
}

function App() {
  return (
    <>
      <Board/>
    </>
  )
}

export default App
