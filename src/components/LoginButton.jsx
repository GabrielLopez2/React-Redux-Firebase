import { useDispatch, useSelector } from "react-redux";
import {
  loginSuccess,
  loginFailure,
  logout,
} from "../features/auth/authSlice";
import { signInWithGoogle, signOutGoogle } from "../api/firebase";
import { useNavigate } from "react-router-dom";

export default function LoginButton() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;
      const token = await user.getIdToken();

      dispatch(
        loginSuccess({
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          token,
        })
      );

      navigate("/privado"); 
    } catch (error) {
      dispatch(loginFailure(error.message));
      console.error("Error al iniciar sesión:", error);
    }
  };

  const handleLogout = async () => {
    navigate("/");

    await signOutGoogle();
    dispatch(logout());
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  };

  const googleStyle = {
    ...buttonStyle,
    backgroundColor: "#4285F4",
    color: "#fff",
  };

  const logoutStyle = {
    ...buttonStyle,
    backgroundColor: "#f3f4f6",
  };

  const googleLogoStyle = {
    width: "18px",
    height: "18px",
    borderRadius: "3px",
    background:
      "conic-gradient(from 45deg, #ea4335 0 25%, #fbbc05 25% 50%, #34a853 50% 75%, #4285f4 75% 100%)",
  };

  return isAuthenticated ? (
    <button style={logoutStyle} onClick={handleLogout}>
      Cerrar sesión
    </button>
  ) : (
    <button style={googleStyle} onClick={handleLogin}>
      <span style={googleLogoStyle} />
      <span>Iniciar sesión con Google</span>
    </button>
  );
}
