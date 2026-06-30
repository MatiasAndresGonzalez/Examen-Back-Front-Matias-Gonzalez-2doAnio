import axios from 'axios';
import { useState, useEffect } from "react";

export default function TallerDetalles({ id, onVolver}) {
        
        const URL = 'http://localhost:3000/api';
    
        const [ taller, setTaller ] = useState([]);
        const [ cargando, setCargando ] = useState(true);
        const [ error, setError ] = useState(false);
    
        useEffect(() => {
            const fetchTaller = async () => {
                try {
                    const { data } = await axios.get(`${URL}/talleres/${id}`);
                    setTaller(data);
                } catch (error) {
                    console.error(error);
                    setError("Error al cargar taller");
                } finally {
                    setCargando(false);
                }
            }
    
            fetchTaller();
        }, []);
    
        if(cargando)
            return <div className="p-15 text-center text-2xl bg-black text-white font-semibold">...Cargando</div>
    
    
        if(error)
            return <div className="p-15 text-center text-2xl bg-black text-white font-semibold">{error}</div>
            
  return (
    <div className="flex flex-col gap-5 justify-between p-7 text-center font-semibold h-full bg-gray-900 rounded-xl shadow-lg shadow-gray-800 text-white w-2/3">
        <h2>{taller.nombre}</h2>
        <p>Profesor: {taller.profesor}</p>
        <p>Duración en meses: {taller.duracionMeses}</p>
        <p>Costo: ${taller.costo}</p>
        <p>Dia y Horario: {taller.diaHorario}</p>
        <p>Requisitos: {taller.requisitos}</p>
        <button
        className="p-4 text-xl border border-gray-300 mt-5 rounded-2xl bg-green-900 cursor-pointer"
        onClick={onVolver}
        >
            Volver
        </button>
    </div>
  )
}
