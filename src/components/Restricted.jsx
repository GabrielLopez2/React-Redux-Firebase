import { Link } from "react-router-dom";
import LoginButton from "./LoginButton";

export default function Restricted() {
  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fef2f2",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "28px 32px",
    borderRadius: "16px",
    boxShadow: "0 14px 35px rgba(248,113,113,0.3)",
    maxWidth: "460px",
    width: "100%",
    textAlign: "center",
    border: "1px solid #fecaca",
  };

  const iconStyle = {
    fontSize: "36px",
    marginBottom: "8px",
  };

  const titleStyle = {
    fontSize: "24px",
    marginBottom: "8px",
    color: "#b91c1c",
  };

  const textStyle = {
    fontSize: "15px",
    marginBottom: "20px",
    color: "#4b5563",
  };

  const linkStyle = {
    display: "inline-block",
    marginTop: "12px",
    padding: "8px 16px",
    borderRadius: "999px",
    border: "1px solid #b91c1c",
    color: "#b91c1c",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: 500,
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={iconStyle}>🔒</div>
        <h1 style={titleStyle}>Acceso restringido</h1>
        <p style={textStyle}>
          Esta página solo está disponible para usuarios autenticados.
          <br />
          Inicia sesión con tu cuenta de Google para continuar.
        </p>


        <LoginButton />

        <br />
        <Link to="/" style={linkStyle}>
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
