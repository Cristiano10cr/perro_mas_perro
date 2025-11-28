import { useState, useEffect } from "react";

export default function Perros() {
  const [imagen, setImagen] = useState("");
  const [loading, setLoading] = useState(false);

  const cargarPerro = async () => {
    setLoading(true);
    const resp = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await resp.json();
    setImagen(data.message);
    setLoading(false);
  };

  useEffect(() => {
    cargarPerro();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-blue-50 to-purple-50">
      <h1 className="text-5xl font-bold mb-8 text-gray-800 drop-shadow-lg">
        🐕 Perro Aleatorio
      </h1>
      
      <button
        className="relative px-8 py-4 mb-8 text-lg font-bold text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-purple-500/50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden"
        onClick={cargarPerro}
        disabled={loading}
      >
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        <span className="relative flex items-center gap-2">
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Cargando...
            </>
          ) : (
            <>
              🎲 Mostrar otro perro
            </>
          )}
        </span>
      </button>

      {imagen && (
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
          <img
            src={imagen}
            alt="Random Dog"
            className="relative rounded-2xl shadow-2xl w-96 h-96 object-cover transform transition-all duration-300 group-hover:scale-105"
          />
        </div>
      )}
    </div>
  );
}



