
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import "../styles/Logout.css";
import { useAuth } from "../context/AuthContext";


function Logout() {
  const { logout, user, check } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user]);

  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(true);

  function cancelarLogout() {

    // Oculta la ventana de confirmación.
    setMostrarConfirmacion(false);

    // Regresa a la interfaz anterior.
    navigate(-1);
  }

  function confirmarLogout() {

    // Eliminar los datos de autenticación almacenados.
    logout()

    // Redirigir al usuario a la pantalla de Login.
    navigate("/login");
  }

  return (
    <div className="logout-container">

      {mostrarConfirmacion && (

        <div className="logout-modal">

          <div className="logout-icon">
            <span>↪</span>
          </div>

          <h2>¿Cerrar sesión?</h2>

          <p>
            ¿Estás seguro de que deseas cerrar tu sesión?
          </p>

          <div className="logout-buttons">

            <button
              className="btn-cancelar"
              onClick={cancelarLogout}
            >
              Cancelar
            </button>

            <button
              className="btn-logout"
              onClick={confirmarLogout}
            >
              Cerrar sesión
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Logout;
