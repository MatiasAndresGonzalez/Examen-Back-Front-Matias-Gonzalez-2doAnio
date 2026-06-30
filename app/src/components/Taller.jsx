export default function Taller({ taller, onClick}) {
  return (
    <div
    onClick={onClick}
    className="flex flex-col justify-between p-7 text-center h-full bg-gray-800 rounded-xl shadow-lg shadow-gray-700 cursor-pointer  hover:scale-105 transition"
    >
        <h2>{taller.nombre}</h2>
        <p>{taller.profesor}</p>
    </div>
  )
}
