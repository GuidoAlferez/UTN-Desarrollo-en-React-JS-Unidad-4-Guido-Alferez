import React from 'react'
import Tarjeta from './Components/Tarjetas/Tarjeta'
import Imagen from './assets/imagen_avatar.jpeg'
import Imagen2 from './assets/imagen2_avatar.jpeg'
import Imagen3 from './assets/imagen3_avatar.jpg'

function App() {
  return (
  <div>
    <h1 class="titulo">TARJETAS POR REACT</h1>

    <div id="todas-todas-las-tarjetas">
      <Tarjeta
        name="Guido"
        profecion="Programador🤌"
        src={Imagen}
        description="Un buen pibe xd"
      />
      <hr class="hr"/>
      <Tarjeta
        name="Nicolas"
        profecion="Cocinero"
        src={Imagen2}
        description="El amigo"
      />
      <hr class="hr" />
      <Tarjeta
        name="Kevin"
        profecion="Intalador de Aires Acondicionados"
        src={Imagen3}
        description="El Otro amigo"
      />
    </div>
  </div>
  )
}

export default App
