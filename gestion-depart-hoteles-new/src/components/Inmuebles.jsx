

function Inmuebles ({
    nombre,
    precio,
    tipo,
    ubicacion
}) {



return (
<>
<div className="property-card">

      <div className="property-image">
        <img src={imagen} alt={nombre} />

        <span className="property-type">
          {tipo}
        </span>
      </div>

      <div className="property-info">

        <h3>{nombre}</h3>

        <p className="property-price">
          {precio}
        </p>

        <p className="property-location">
          <span>📍</span> {ubicacion}
        </p>

      </div>

    </div>
</>
)}


export default Inmuebles;