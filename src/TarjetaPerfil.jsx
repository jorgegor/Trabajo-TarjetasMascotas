import "./TarjetaPerfil.css";

const TarjetaPerfil = ({ nombre, tipo, raza, edad, peso, vacunado }) => {
    const getIcon = (tipoMascota) => {
        if (tipoMascota.toLowerCase() === "gato") return "🐱";
        if (tipoMascota.toLowerCase() === "raton") return "🐹";
        return "🐶";
    };

    return (
        <div className="tarjeta">
            <div className="foto">
                {getIcon(tipo)}
            </div>
            <h2>{nombre}</h2>
            <p className="tipo-raza">{tipo} - {raza}</p>
            
            <div className="badges">
                <span className="badge">{edad}</span>
                <span className="badge">{peso}</span>
            </div>

            <button className={`btn-vacuna ${vacunado === "si" ? "vacunado" : "no-vacunado"}`}>
                {vacunado === "si" ? "Vacunado" : "No vacunado"}
            </button>
        </div>
    );
};

export default TarjetaPerfil;