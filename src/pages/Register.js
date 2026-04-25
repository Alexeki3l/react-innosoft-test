import React, { useState, useContext } from "react";
import { useHistory, Link } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { AppContext } from "../context/AppContext";
import api from "../services/api";

const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,20}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Register() {
  const { showSnack } = useContext(AppContext);
  const history = useHistory();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const doRegister = async () => {
    if (!form.username || !form.email || !form.password) {
      showSnack("Todos los campos son requeridos.", "error");
      return;
    }
    if (!emailRegex.test(form.email)) {
      showSnack("Ingresa un correo electrónico válido.", "error");
      return;
    }
    if (!pwRegex.test(form.password)) {
      showSnack(
        "La contraseña debe tener entre 8 y 20 caracteres, al menos una mayúscula, una minúscula y un número.",
        "error",
      );
      return;
    }

    setLoading(true);
    try {
      await api.post("api/auth/register", {
        username: form.username,
        email: form.email,
        password: form.password,
      });
      showSnack("¡Registro exitoso! Ahora puedes iniciar sesión.");
      setTimeout(() => history.push("/login"), 1500);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Error al crear la cuenta. Intenta de nuevo.";
      showSnack(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const FIELDS = [
    {
      label: "Nombre Usuario *",
      name: "username",
      type: "text",
      icon: "person",
    },
    {
      label: "Dirección de correo *",
      name: "email",
      type: "email",
      icon: "email",
    },
    { label: "Contraseña *", name: "password", type: "password", icon: "lock" },
  ];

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
          maxWidth: 460,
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
              person_add
            </span>
          </div>
          <h5 style={{ fontWeight: 700, color: "#1C3557" }}>Registro</h5>
          <p className="text-muted mb-0" style={{ fontSize: 14 }}>
            Crea tu cuenta en Innovasoft S.A.
          </p>
        </div>

        {/* Campos */}
        {FIELDS.map((f) => (
          <div className="mb-3" key={f.name}>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <span
                  className="material-icons"
                  style={{ color: "#1C3557", fontSize: 20 }}
                >
                  {f.icon}
                </span>
              </span>
              <input
                type={f.type}
                className="form-control"
                placeholder={f.label}
                name={f.name}
                value={form[f.name]}
                onChange={handle}
                style={{ borderRadius: "0 8px 8px 0" }}
              />
            </div>
          </div>
        ))}

        <p className="text-muted mb-3" style={{ fontSize: 12 }}>
          Contraseña: 8–20 caracteres, al menos una mayúscula, minúscula y
          número.
        </p>

        {/* Botón */}
        <button
          className="btn btn-primary w-100 fw-bold"
          style={{ height: 52, borderRadius: 26, fontSize: 16 }}
          onClick={doRegister}
          disabled={loading}
        >
          {loading ? (
            <Spinner animation="border" size="sm" style={{ color: "#fff" }} />
          ) : (
            "REGISTRARME"
          )}
        </button>

        {/* Link login */}
        <div className="text-center mt-3">
          <span className="text-muted" style={{ fontSize: 14 }}>
            ¿Ya tienes cuenta?{" "}
            <Link
              to="/login"
              style={{
                color: "#1C3557",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Inicia sesión
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
