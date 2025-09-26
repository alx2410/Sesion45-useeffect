
import './App.css'
import { NumeroPar } from './componentes/Numeropar'
import { Cronometro } from './componentes/Cronometro'
import { WindowSize } from './componentes/WindowSize'
import { PokemonList } from './componentes/PokemonList'


function App() {
  

  return (
    <>
<div>
      <h1>Es par o impar</h1>
      <NumeroPar />
    </div>



    <div>

      <Cronometro />
    </div>



    <div>
      
      <WindowSize />
    </div>



    <div>

      <PokemonList />
    </div>

    </>
  )
}

export default App
