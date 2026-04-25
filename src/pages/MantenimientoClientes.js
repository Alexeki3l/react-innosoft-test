import React, { useState, useContext, useEffect } from "react";
import { useHistory, useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { Spinner } from "react-bootstrap";
import { AppContext } from "../context/AppContext";
import api from "../services/api";

export function MantenimientoClientes() {
  const { user, showSnack } = useContext(AppContext);
  const history = useHistory();
  const location = useLocation();
  const { id } = useParams();

  const isNew = location.pathname.includes("/nuevo");

  const FORM_INIT = {
    nombre: "",
    apellidos: "",
    identificacion: "",
    telefonoCelular: "",
    otroTelefono: "",
    direccion: "",
    fNacimiento: "",
    fAfiliacion: "",
    sexo: "",
    resenaPersonal: "",
    imagen: null,
    interesFK: "",
  };

  const [form, setForm] = useState(FORM_INIT);
  const [imgPreview, setImgPreview] = useState(null);
  const [intereses, setIntereses] = useState([]);
  const [loadingIntereses, setLoadingIntereses] = useState(true);
  const [loadingCliente, setLoadingCliente] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  // ── Cargar intereses ───────────────────────────────────────────────────
  useEffect(() => {
    const fetchIntereses = async () => {
      try {
        const { data } = await api.get("api/interest/listado");
        setIntereses(data.data || []);
      } catch {
        showSnack("No se pudo cargar el listado de intereses.", "error");
      } finally {
        setLoadingIntereses(false);
      }
    };
    fetchIntereses();
  }, []);

  // ── Cargar cliente (edición) ───────────────────────────────────────────
  useEffect(() => {
    if (isNew) return;
    const fetchCliente = async () => {
      try {
        const { data } = await api.get(`api/client/obtener/${id}`);
        setForm({
          nombre: data.nombre || "",
          apellidos: data.apellidos || "",
          identificacion: data.identificacion || "",
          telefonoCelular: data.telefonoCelular || "",
          otroTelefono: data.otroTelefono || "",
          direccion: data.direccion || "",
          fNacimiento: data.fNacimiento ? data.fNacimiento.split("T")[0] : "",
          fAfiliacion: data.fAfiliacion ? data.fAfiliacion.split("T")[0] : "",
          sexo: data.sexo || "",
          resenaPersonal: data.resenaPersonal || "",
          imagen: data.imagen || null,
          interesFK: data.interesesId || "",
        });
        if (data.imagen) setImgPreview(data.imagen);
      } catch {
        showSnack("No se pudo cargar la información del cliente.", "error");
      } finally {
        setLoadingCliente(false);
      }
    };
    fetchCliente();
  }, [id, isNew]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const handleImage = async (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (!selected.type.startsWith("image/")) {
      showSnack("El archivo seleccionado no es una imagen válida.", "error");
      return;
    }
    const base64 = await toBase64(selected);
    setImgPreview(URL.createObjectURL(selected));
    setForm((f) => ({ ...f, imagen: base64 }));
  };

  // ── Validaciones ───────────────────────────────────────────────────────
  const validate = () => {
    const req = [
      "nombre",
      "apellidos",
      "identificacion",
      "telefonoCelular",
      "direccion",
      "fNacimiento",
      "fAfiliacion",
      "sexo",
      "resenaPersonal",
      "interesFK",
    ];
    for (const field of req) {
      if (!form[field]) {
        showSnack("Todos los campos marcados con * son requeridos.", "error");
        return false;
      }
    }
    if (form.nombre.length > 50) {
      showSnack("Nombre: máximo 50 caracteres.", "error");
      return false;
    }
    if (form.apellidos.length > 100) {
      showSnack("Apellidos: máximo 100 caracteres.", "error");
      return false;
    }
    if (form.identificacion.length > 20) {
      showSnack("Identificación: máximo 20 caracteres.", "error");
      return false;
    }
    if (form.telefonoCelular.length > 20) {
      showSnack("Tel. Celular: máximo 20 caracteres.", "error");
      return false;
    }
    if (form.otroTelefono.length > 20) {
      showSnack("Tel. Otro: máximo 20 caracteres.", "error");
      return false;
    }
    if (form.direccion.length > 200) {
      showSnack("Dirección: máximo 200 caracteres.", "error");
      return false;
    }
    if (form.resenaPersonal.length > 200) {
      showSnack("Reseña: máximo 200 caracteres.", "error");
      return false;
    }
    return true;
  };

  // ── Guardar ────────────────────────────────────────────────────────────
  const doSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      if (isNew) {
        await api.post("/api/client/crear", {
          nombre: form.nombre,
          apellidos: form.apellidos,
          identificacion: form.identificacion,
          celular: form.telefonoCelular,
          otroTelefono: form.otroTelefono || "",
          direccion: form.direccion,
          fNacimiento: form.fNacimiento,
          fAfiliacion: form.fAfiliacion,
          sexo: form.sexo,
          resenaPersonal: form.resenaPersonal,
          imagen: form.imagen || "",
          interesFK: form.interesFK,
          usuarioId: user.userid,
        });

        showSnack("¡Cliente creado exitosamente!", "success");
      } else {
        await api.post("/api/client/update", {
          id: id,
          nombre: form.nombre,
          apellidos: form.apellidos,
          identificacion: form.identificacion,
          telefonoCelular: form.telefonoCelular,
          otroTelefono: form.otroTelefono || "",
          direccion: form.direccion,
          fNacimiento: form.fNacimiento,
          fAfiliacion: form.fAfiliacion,
          sexo: form.sexo,
          resennaPersonal: form.resenaPersonal,
          imagen: form.imagen || "",
          interesFK: form.interesFK,
          usuarioId: user.userid,
        });
        showSnack("Cliente editado satisfactoriamente.", "success");
      }
      history.push("/app/clientes");
    } catch (err) {
      let msg = "";
      if (axios.isAxiosError(err)) {
        const errors = Object.values(err.response?.data?.errors || {});
        msg = "Ocurrio un error al guardar el cliente";
      }

      msg =
        err.response?.data?.message || msg
          ? `Error: ${msg}.`
          : `Error: ${err.message}.`;
      showSnack(msg, "error");
    } finally {
      setSaving(false);
    }
  };

  const isLoading = loadingIntereses || loadingCliente;

  if (isLoading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: 300 }}
      >
        <Spinner animation="border" style={{ color: "#1C3557" }} />
      </div>
    );
  }

  const TEXT_FIELDS = [
    {
      label: "Identificación *",
      name: "identificacion",
      type: "text",
      icon: "badge",
      col: "col-12 col-sm-4",
    },
    {
      label: "Nombre *",
      name: "nombre",
      type: "text",
      icon: "person",
      col: "col-12 col-sm-4",
    },
    {
      label: "Apellidos *",
      name: "apellidos",
      type: "text",
      icon: "person_outline",
      col: "col-12 col-sm-4",
    },
    {
      label: "Teléfono Celular *",
      name: "telefonoCelular",
      type: "tel",
      icon: "phone_iphone",
      col: "col-12 col-sm-4",
    },
    {
      label: "Teléfono Otro",
      name: "otroTelefono",
      type: "tel",
      icon: "phone",
      col: "col-12 col-sm-4",
    },
  ];

  return (
    <div>
      {/* Page header */}
      <div className="d-flex align-items-center mb-3">
        <button
          className="btn me-3"
          style={{ color: "#1C3557" }}
          onClick={() => history.push("/app/clientes")}
        >
          <span className="material-icons">arrow_back</span>
        </button>
        <div>
          <h4 style={{ fontWeight: 700, color: "#1C3557", marginBottom: 2 }}>
            Mantenimiento de clientes
          </h4>
          <p className="text-muted mb-0" style={{ fontSize: 14 }}>
            {isNew
              ? "Registro de nuevo cliente"
              : `Editando: ${form.nombre} ${form.apellidos}`}
          </p>
        </div>
      </div>

      <div
        className="card border-0"
        style={{
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* ── Card header con imagen ── */}
        <div
          style={{
            background: "linear-gradient(135deg,#1C3557,#2d5080)",
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div className="d-flex align-items-center" style={{ gap: 20 }}>
            {/* Avatar editable */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: imgPreview
                    ? "transparent"
                    : "linear-gradient(135deg,#C9A84C,#9c7e30)",
                  border: "3px solid rgba(255,255,255,0.3)",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                {imgPreview ? (
                  <img
                    src={imgPreview}
                    alt="preview"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  form.nombre?.charAt(0).toUpperCase() || (
                    <span className="material-icons">person</span>
                  )
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                id="client-foto"
                style={{ display: "none" }}
                onChange={handleImage}
              />
              <label
                htmlFor="client-foto"
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "#C9A84C",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #fff",
                }}
              >
                <span
                  className="material-icons"
                  style={{ color: "#fff", fontSize: 15 }}
                >
                  camera_alt
                </span>
              </label>
            </div>

            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 17 }}>
                {form.nombre
                  ? `${form.nombre} ${form.apellidos}`
                  : isNew
                    ? "Nuevo Cliente"
                    : "—"}
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
                {isNew ? "Completar todos los campos *" : `ID: ${id}`}
              </div>
            </div>
          </div>

          {/* Botones cabecera */}
          <div className="d-flex" style={{ gap: 8 }}>
            <button
              className="btn fw-semibold d-flex align-items-center gap-1"
              style={{
                borderRadius: 20,
                color: "#fff",
                borderColor: "rgba(255,255,255,0.4)",
                border: "1px solid rgba(255,255,255,0.4)",
              }}
              onClick={() => history.push("/app/clientes")}
            >
              <span className="material-icons" style={{ fontSize: 18 }}>
                arrow_back
              </span>
              Regresar
            </button>
            <button
              className="btn fw-bold d-flex align-items-center gap-1"
              style={{
                borderRadius: 20,
                background: "#C9A84C",
                color: "#fff",
                border: "none",
              }}
              onClick={doSave}
              disabled={saving}
            >
              {saving ? (
                <Spinner
                  animation="border"
                  size="sm"
                  style={{ color: "#fff" }}
                />
              ) : (
                <span className="material-icons" style={{ fontSize: 18 }}>
                  save
                </span>
              )}
              {saving ? "Guardando…" : "Guardar"}
            </button>
          </div>
        </div>

        {/* ── Formulario ── */}
        <div className="card-body p-4">
          <div
            className="text-uppercase fw-bold mb-2"
            style={{ color: "#1C3557", letterSpacing: 1, fontSize: 11 }}
          >
            Datos del Cliente
          </div>
          <hr className="mb-4" />

          <div className="row g-3">
            {/* Campos de texto */}
            {TEXT_FIELDS.map((f) => (
              <div key={f.name} className={f.col}>
                <label
                  className="form-label fw-semibold"
                  style={{ fontSize: 13, color: "#444" }}
                >
                  {f.label}
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <span
                      className="material-icons"
                      style={{ color: "#1C3557", fontSize: 18 }}
                    >
                      {f.icon}
                    </span>
                  </span>
                  <input
                    type={f.type}
                    className="form-control"
                    name={f.name}
                    value={form[f.name]}
                    onChange={handle}
                    style={{ borderRadius: "0 8px 8px 0" }}
                  />
                </div>
              </div>
            ))}

            {/* Género */}
            <div className="col-12 col-sm-4">
              <label
                className="form-label fw-semibold"
                style={{ fontSize: 13, color: "#444" }}
              >
                Género *
              </label>
              <select
                className="form-select"
                name="sexo"
                value={form.sexo}
                onChange={handle}
                style={{ borderRadius: 8 }}
              >
                <option value="">Seleccione</option>
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
              </select>
            </div>

            {/* Fecha Nacimiento */}
            <div className="col-12 col-sm-4">
              <label
                className="form-label fw-semibold"
                style={{ fontSize: 13, color: "#444" }}
              >
                Fecha de Nacimiento *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <span
                    className="material-icons"
                    style={{ color: "#1C3557", fontSize: 18 }}
                  >
                    calendar_today
                  </span>
                </span>
                <input
                  type="date"
                  className="form-control"
                  name="fNacimiento"
                  value={form.fNacimiento}
                  onChange={handle}
                  style={{ borderRadius: "0 8px 8px 0" }}
                />
              </div>
            </div>

            {/* Fecha Afiliación */}
            <div className="col-12 col-sm-4">
              <label
                className="form-label fw-semibold"
                style={{ fontSize: 13, color: "#444" }}
              >
                Fecha de Afiliación *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <span
                    className="material-icons"
                    style={{ color: "#1C3557", fontSize: 18 }}
                  >
                    calendar_today
                  </span>
                </span>
                <input
                  type="date"
                  className="form-control"
                  name="fAfiliacion"
                  value={form.fAfiliacion}
                  onChange={handle}
                  style={{ borderRadius: "0 8px 8px 0" }}
                />
              </div>
            </div>

            {/* Intereses */}
            <div className="col-12 col-sm-4">
              <label
                className="form-label fw-semibold"
                style={{ fontSize: 13, color: "#444" }}
              >
                Intereses *
              </label>
              <select
                className="form-select"
                name="interesFK"
                value={form.interesFK}
                onChange={handle}
                style={{ borderRadius: 8 }}
              >
                <option value="">Seleccione</option>
                {intereses.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.descripcion}
                  </option>
                ))}
              </select>
            </div>

            {/* Dirección */}
            <div className="col-12">
              <label
                className="form-label fw-semibold"
                style={{ fontSize: 13, color: "#444" }}
              >
                Dirección *
              </label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <span
                    className="material-icons"
                    style={{ color: "#1C3557", fontSize: 18 }}
                  >
                    location_on
                  </span>
                </span>
                <input
                  type="text"
                  className="form-control"
                  name="direccion"
                  value={form.direccion}
                  onChange={handle}
                  maxLength={200}
                  style={{ borderRadius: "0 8px 8px 0" }}
                />
              </div>
            </div>

            {/* Reseña Personal */}
            <div className="col-12">
              <label
                className="form-label fw-semibold"
                style={{ fontSize: 13, color: "#444" }}
              >
                Reseña Personal *
              </label>
              <div className="input-group align-items-start">
                <span
                  className="input-group-text bg-white"
                  style={{ paddingTop: 10 }}
                >
                  <span
                    className="material-icons"
                    style={{ color: "#1C3557", fontSize: 18 }}
                  >
                    notes
                  </span>
                </span>
                <textarea
                  className="form-control"
                  name="resenaPersonal"
                  value={form.resenaPersonal}
                  onChange={handle}
                  rows={3}
                  maxLength={200}
                  style={{ borderRadius: "0 8px 8px 0" }}
                />
              </div>
              <small className="text-muted">
                {form.resenaPersonal.length}/200
              </small>
            </div>
          </div>

          <hr className="my-4" />

          {/* Botones inferiores */}
          <div className="d-flex justify-content-end" style={{ gap: 12 }}>
            <button
              className="btn btn-outline-primary fw-semibold d-flex align-items-center gap-1"
              style={{ borderRadius: 22, minWidth: 130 }}
              onClick={() => history.push("/app/clientes")}
            >
              <span className="material-icons" style={{ fontSize: 18 }}>
                close
              </span>
              Cancelar
            </button>
            <button
              className="btn btn-primary fw-bold d-flex align-items-center gap-1"
              style={{ borderRadius: 22, minWidth: 170 }}
              onClick={doSave}
              disabled={saving}
            >
              {saving ? (
                <Spinner
                  animation="border"
                  size="sm"
                  style={{ color: "#fff" }}
                />
              ) : (
                <span className="material-icons" style={{ fontSize: 18 }}>
                  save
                </span>
              )}
              {saving
                ? "Guardando…"
                : isNew
                  ? "Guardar Cliente"
                  : "Actualizar Cliente"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
