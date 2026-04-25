import React, { useState, useContext } from "react";
import { useHistory, Link } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { AppContext } from "../context/AppContext";
import api from "../services/api";
import { BASE_URL } from "../services/api";

const REMEMBER_KEY = "executive_remember_user";
const AUTH_KEY = "executive_auth";

export function Login() {
  const { setUser, setCredentials, showSnack } = useContext(AppContext);
  const history = useHistory();

  const [form, setForm] = useState({
    username: localStorage.getItem(REMEMBER_KEY) || "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(
    !!localStorage.getItem(REMEMBER_KEY),
  );

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const doLogin = async () => {
    if (!form.username || !form.password) {
      showSnack("Usuario y contraseña son requeridos.", "error");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post(
        `${BASE_URL}/api/auth/login`,
        // `http://localhost:8000/api/auth/login`,

        { username: form.username, password: form.password },
      );
      if (remember) {
        localStorage.setItem(REMEMBER_KEY, form.username);
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }

      setCredentials({ username: form.username, password: form.password });
      setUser({
        username: data.data.username,
        userid: data.data.userid,
        token: data.data.token,
        expiration: data.data.expiration,
      });

      try {
        localStorage.setItem(
          AUTH_KEY,
          JSON.stringify({
            username: data.data.username,
            userid: data.data.userid,
            token: data.data.token,
            expiration: data.data.expiration,
          }),
        );
      } catch (error) {
        console.warn("No se pudo guardar auth", error);
      }

      showSnack("¡Bienvenido! Sesión iniciada correctamente.");
      history.push("/app/inicio");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Credenciales incorrectas. Verifica tus datos.";
      showSnack(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg,#0e1f33 0%,#1C3557 55%,#2d5080 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        className="bg-white"
        style={{
          width: "100%",
          maxWidth: 420,
          padding: 40,
          borderRadius: 20,
          boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
        }}
      >
        {/* Logo */}
        <div className="text-center mb-4">
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              margin: "0 auto 16px",
              background: "linear-gradient(135deg,#1C3557,#C9A84C)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className="material-icons"
              style={{ color: "#fff", fontSize: 36 }}
            >
              business_center
            </span>
          </div>
          <h5 style={{ fontWeight: 700, color: "#1C3557" }}>Iniciar Sesión</h5>
          <p className="text-muted mb-0" style={{ fontSize: 14 }}>
            Gestión empresarial
          </p>
        </div>

        {/* Usuario */}
        <div className="mb-3">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <span
                className="material-icons"
                style={{ color: "#1C3557", fontSize: 20 }}
              >
                person
              </span>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Usuario *"
              name="username"
              value={form.username}
              onChange={handle}
              onKeyDown={(e) => e.key === "Enter" && doLogin()}
              style={{ borderRadius: "0 8px 8px 0" }}
            />
          </div>
        </div>

        {/* Contraseña */}
        <div className="mb-3">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <span
                className="material-icons"
                style={{ color: "#1C3557", fontSize: 20 }}
              >
                lock
              </span>
            </span>
            <input
              type={showPw ? "text" : "password"}
              className="form-control"
              placeholder="Contraseña *"
              name="password"
              value={form.password}
              onChange={handle}
              onKeyDown={(e) => e.key === "Enter" && doLogin()}
              style={{ borderRadius: 0 }}
            />
            <button
              type="button"
              className="input-group-text bg-white"
              onClick={() => setShowPw(!showPw)}
              style={{ cursor: "pointer", borderRadius: "0 8px 8px 0" }}
            >
              <span
                className="material-icons"
                style={{ fontSize: 20, color: "#666" }}
              >
                {showPw ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
        </div>

        {/* Recuérdame */}
        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            id="remember"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label
            className="form-check-label text-muted"
            htmlFor="remember"
            style={{ fontSize: 14 }}
          >
            Recuérdame
          </label>
        </div>

        {/* Botón */}
        <button
          className="btn btn-primary w-100 fw-bold"
          style={{ height: 52, borderRadius: 26, fontSize: 16 }}
          onClick={doLogin}
          disabled={loading}
        >
          {loading ? (
            <Spinner animation="border" size="sm" style={{ color: "#fff" }} />
          ) : (
            "INICIAR SESIÓN"
          )}
        </button>

        {/* Link registro */}
        <div className="text-center mt-3">
          <span className="text-muted" style={{ fontSize: 14 }}>
            ¿No tiene una cuenta?{" "}
            <Link
              to="/register"
              style={{
                color: "#1C3557",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Regístrese
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
