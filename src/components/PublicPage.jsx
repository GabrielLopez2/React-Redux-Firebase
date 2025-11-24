import LoginButton from "./LoginButton";

export default function PublicPage() {
  const pageStyle = {
    minHeight: "100vh",
    margin: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(16,185,129,0.08))",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "32px 40px",
    borderRadius: "16px",
    boxShadow: "0 18px 45px rgba(15,23,42,0.15)",
    maxWidth: "480px",
    width: "100%",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "32px",
    marginBottom: "8px",
  };

  const subtitleStyle = {
    fontSize: "16px",
    marginBottom: "24px",
    color: "#4b5563",
  };

  const badgeStyle = {
    display: "inline-block",
    marginBottom: "16px",
    padding: "4px 12px",
    borderRadius: "999px",
    backgroundColor: "#eff6ff",
    color: "#1d4ed8",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontWeight: 600,
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Bienvenido</h1>
        <p style={subtitleStyle}>
          Para acceder al área privada debes iniciar sesión con tu cuenta de
          Google. Una vez autenticado, podrás ver el contenido restringido.
        </p>
        <LoginButton />
      </div>
    </div>
  );
}
