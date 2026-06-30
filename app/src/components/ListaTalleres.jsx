import axios from 'axios';
import { useState, useEffect } from "react";
import Taller from './Taller';

export default function ListaTalleres({ onSeleccionar }) {
    
    const URL = 'http://localhost:3000/api';

    const [ talleres, setTalleres ] = useState([]);
    const [ cargando, setCargando ] = useState(true);
    const [ error, setError ] = useState(false);

    useEffect(() => {
        const fetchTalleres = async () => {
            try {
                const { data } = await axios.get(`${URL}/talleres`);
                setTalleres(data);
            } catch (error) {
                console.error(error);
                setError("Error al cargar catalogo de talleres");
            } finally {
                setCargando(false);
            }
        }

        fetchTalleres();
    }, []);

    if(cargando)
        return <div className="p-15 text-center text-2xl bg-black text-white font-semibold">...Cargando</div>


    if(error)
        return <div className="p-15 text-center text-2xl bg-black text-white font-semibold">{error}</div>

  return (
    <div className='flex flex-col justify-center p-5 bg-gray-900 text-white w-8/9 md:w-4/5 rounded-md'>
            <h1 className="text-lg text-center mb-5">Catálogo de Talleres</h1>
            <div className=" grid grid-cols-2 md:grid-cols-5 gap-5 items-stretch">
            {
                talleres.map(t =>
                    <Taller
                    key={t.id}
                    taller={t}
                    onClick={() => onSeleccionar(t.id)}                
                    />
                )
            }
            </div>
        </div>
  )
}
