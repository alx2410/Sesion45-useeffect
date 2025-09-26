
import './App.css'
import { NumeroPar } from './componentes/Numeropar'
import { Cronometro } from './componentes/Cronometro'
import { WindowSize } from './componentes/WindowSize'
import { PokemonList } from './componentes/PokemonList'
import { ListaUsuarios } from './componentes/ListaUsuarios'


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


    <div>
      
      <ListaUsuarios />
    </div>

    </>
  )
}

export default App
