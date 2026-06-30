export default function Libro({ libro, onClick }) {
  return (
    <div
    onClick={onClick}
    className="flex flex-col justify-between p-7 text-center h-full bg-gray-800 rounded-xl shadow-lg shadow-gray-700 cursor-pointer  hover:scale-105 transition"
    >
        <h2>{libro.titulo}</h2>
        <p>{libro.autor}</p>
    </div>
  )
}
