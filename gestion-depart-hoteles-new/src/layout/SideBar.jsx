import { Link, useLocation, useParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import "../styles/SideBar.css"

export const SideBar = () => {
  const { user, logged } = useAuth();
  const { pathname } = useLocation();
  const location = pathname.split("/")[1];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>GDH</span>
      </div>

      <nav className="nav">
        <div className="nav-label">Principal</div>

        <Link
          className={`nav-item${location === "" ? " active" : ""}`}
          to={"/"}
        >
          Inicio
        </Link>

        <Link className="btn-btn-ghost" to={"/login"}>
              Login
            </Link>

              <Link className="btn-btn-ghost-2" to={"/logout"}>
              Logout
            </Link>

        {logged && (
          <>
            <Link
              className={`nav-item-2${location === "perfil" ? " active" : ""}`}
              to={"/perfil"}
            >
              Perfil
            </Link>
            <Link
              className={`nav-item-3${location === "miscompras" ? " active" : ""}`}
            >
              Mis compras
            </Link>
          </>
         )}

        {user && user.rol === "Admin" && (
          <Link
            className={`nav-item-4${location === "compras" ? " active" : ""}`}
          >
            Compras
          </Link>
        )}

        {user && user.rol === "Admin" && (
          <>
            <div className="nav-label">Administración</div>
            <Link
              className={`nav-item-5${location === "productos" ? " active" : ""}`}
              to={"/productos"}
            >
              Productos
            </Link>
            <Link
              className={`nav-item-6${location === "usuarios" ? " active" : ""}`}
              to={"/usuarios"}
            >
              Usuarios
            </Link>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        {user && (
          <Link className="nav-item-7" to={"/perfil"}>
            <span className="avatar avatar-sm">{user.iniciales}</span> Mi
            cuenta{" "}
          </Link>
        )}
      </div>
    </aside>
  );
};