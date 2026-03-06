import TarjetaPerfil from "./TarjetaPerfil";
import "./App.css";

function App() {
  const mascotas = [
    { nombre: "tom", tipo: "raton", raza: "Labrador", edad: "2 años", peso: "0.05 kg", vacunado: "si" },
    { nombre: "pelusa", tipo: "Gato", raza: "Siames", edad: "2 años", peso: "4 kg", vacunado: "no" },
    { nombre: "hanna", tipo: "Gato", raza: "Persa", edad: "2 años", peso: "3 kg", vacunado: "no" },
    { nombre: "Rocky", tipo: "Perro", raza: "Pastor Alemán", edad: "3 años", peso: "30 kg", vacunado: "si" },
    { nombre: "negrito", tipo: "perro", raza: "criollo", edad: "1 años", peso: " 25 kg", vacunado: "no" },
    { nombre: "Toby", tipo: "Perro", raza: "pitbul", edad: "5 años", peso: "25 kg", vacunado: "si" }
  ];

  return (
    <div className="app-wrapper">
      <div className="contenedor-tarjetas">
        {mascotas.map((mascota, index) => (
          <TarjetaPerfil
            key={index}
            nombre={mascota.nombre}
            tipo={mascota.tipo}
            raza={mascota.raza}
            edad={mascota.edad}
            peso={mascota.peso}
            vacunado={mascota.vacunado}
          />
        ))}
      </div>
    </div>
  );
}

export default App;