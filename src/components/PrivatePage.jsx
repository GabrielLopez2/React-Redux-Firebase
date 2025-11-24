import { useSelector } from "react-redux";
import LoginButton from "./LoginButton";

export default function PrivatePage() {
  const user = useSelector((state) => state.auth.user);

  const pageStyle = {
    minHeight: "100vh",
    margin: 0,
    padding: "32px",
    backgroundColor: "#0f172a",
    color: "#e5e7eb",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#020617",
    borderRadius: "18px",
    padding: "24px 28px",
    maxWidth: "640px",
    margin: "0 auto",
    boxShadow: "0 22px 60px rgba(0,0,0,0.45)",
    border: "1px solid rgba(148,163,184,0.3)",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  };

  const userInfoStyle = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  };

  const avatarStyle = {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    border: "2px solid #22c55e",
  };

  const nameStyle = {
    fontSize: "20px",
    fontWeight: 600,
  };

  const emailStyle = {
    fontSize: "14px",
    color: "#9ca3af",
  };

  const titleStyle = {
    fontSize: "24px",
    marginBottom: "8px",
  };

  const textStyle = {
    fontSize: "15px",
    color: "#cbd5f5",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <div>
            <h2 style={titleStyle}>Zona privada</h2>
            <p style={textStyle}>
              Has iniciado sesión correctamente con Google. Esta sección es de
              acceso restringido.
            </p>
          </div>
          <LoginButton />
        </div>

        {user && (
          <div style={userInfoStyle}>
            <img
              src={user.photoURL}
              alt="foto de perfil"
              style={avatarStyle}
            />
            <div>
              <div style={nameStyle}>{user.displayName}</div>
              <div style={emailStyle}>{user.email}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
