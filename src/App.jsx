import { useState } from "react";
import Button from "./Button";
import axios from "axios";

function App() {
  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState([]);

  const handleSearch = () => {
    axios
      .get(`https://restcountries.com/v3.1/name/${search}`)
      .then((res) => {
        setCountries(res.data);
      }) //Estudar esse código
      .catch((err) => {
        console.error("Erro ao buscar país:", err);
      });
  };

  return (
    <div className="p-6 bg-gray-400 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">
        Countries Search with API REST Countries
      </h1>
      <div className="text-center">
        <input
          placeholder="Digite o nome do país"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[200px] rounded-md  m-2 border p-1"
        />

        <button
          className="mr-6"
          onClick={() => {
            setSearch("");
            handleSearch(); // refaz a busca com vazio
          }}
        >
          x
        </button>

        <button
          className="w-28 rounded-md bg-black text-white"
          onClick={handleSearch}
        >
          Buscar
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {countries.map(
          (
            country //Renderizando a lista de produtos da API
          ) => (
            <div
              key={country.cca3}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 gap-4 flex flex-col items-center mt-6"
            >
              <img
                src={country.flags.svg}
                alt={country.name.common}
                className="w-24 h-24 object-cover rounded mb-4"
              />
              <h2 className="text-center font-semibold text-lg mb-2">
                {country.name.common}
              </h2>
              <p className="text-zinc-400 font-bold text-lg">
                Região: {country.region}
              </p>
              <p className="text-zinc-400 font-bold text-lg">
                Capital:{" "}
                {country.capital ? country.capital[0] : "Não informado"}
              </p>
              <p className="text-zinc-400 font-bold text-lg">
                População: {country.population}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;
