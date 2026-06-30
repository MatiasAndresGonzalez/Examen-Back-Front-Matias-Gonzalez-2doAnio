import { useState } from 'react'
import ListaLibros from './components/ListaLibros';
import LibroDetalle from './components/LibroDetalle';
import Header from './components/Header';
import Footer from './components/Footer';
import TallerDetalles from './components/TallerDetalles';
import ListaTalleres from './components/ListaTalleres';

function App() {

  const [ libroSeleccionadoId, setLibroSeleccionadoId ] = useState(null);
  const [ tallerSeleccionadoId, setTallerSeleccionadoId ] = useState(null);

  return (
    <>
    <Header/>
      <div className='flex flex-col items-center bg-gray-950'>
        <div className='flex flex-col items-center p-5'>
          {
            libroSeleccionadoId ?
            <LibroDetalle
            id={libroSeleccionadoId}
            onVolver={() => setLibroSeleccionadoId(null)}
            />
            :
            <ListaLibros
            onSeleccionar={setLibroSeleccionadoId}
            />
          }
        </div>

        <hr />

        <div className='flex flex-col items-center p-5'>
          {
            tallerSeleccionadoId ?
            <TallerDetalles
            id={tallerSeleccionadoId}
            onVolver={() => setTallerSeleccionadoId(null)}
            />
            :
            <ListaTalleres
            onSeleccionar={setTallerSeleccionadoId}
            />
          }
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default App
