import Libro from "./Libro";
import axios from 'axios';
import { useState, useEffect } from "react";

export default function ListaLibros({ onSeleccionar }) {

    const URL = 'http://localhost:3000/api';

    const [ libros, setLibros ] = useState([]);
    const [ cargando, setCargando ] = useState(true);
    const [ error, setError ] = useState(false);

    useEffect(() => {
        const fetchLibros = async () => {
            try {
                const { data } = await axios.get(`${URL}/libros`);
                setLibros(data);
            } catch (error) {
                console.error(error);
                setError("Error al cargar catalogo de libros");
            } finally {
                setCargando(false);
            }
        }

        fetchLibros();
    }, []);

    if(cargando)
        return <div className="p-15 text-center text-2xl bg-black text-white font-semibold">...Cargando</div>


    if(error)
        return <div className="p-15 text-center text-2xl bg-black text-white font-semibold">{error}</div>

  return (
    <div className='flex flex-col justify-center p-5 bg-gray-900 text-white w-8/9 md:w-4/5 rounded-md'>
        <h1 className="text-lg text-center mb-5">Catálogo de Libros</h1>
        <div className=" grid grid-cols-2 md:grid-cols-5 gap-5 items-stretch">
        {
            libros.map(l =>
                <Libro
                key={l.id}
                libro={l}
                onClick={() => onSeleccionar(l.id)}                
                />
            )
        }
        </div>
    </div>
  )
}
