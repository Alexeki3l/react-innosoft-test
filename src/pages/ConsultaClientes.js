import React, { useState, useContext, useCallback } from "react";
import { useHistory } from "react-router-dom";
import { Modal, Spinner } from "react-bootstrap";
import { AppContext } from "../context/AppContext";
import api from "../services/api";

export function ConsultaClientes() {
  const { user, showSnack } = useContext(AppContext);
  const history = useHistory();

  const [filters, setFilters] = useState({ nombre: "", identificacion: "" });
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [delDlg, setDelDlg] = useState({ open: false, item: null });
  const [deleting, setDeleting] = useState(false);

  const handleFilter = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const buscar = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.post("api/client/listado", {
        identificacion: filters.identificacion || undefined,
        nombre: filters.nombre || undefined,
        usuarioId: user.userid,
      });
      setClientes(data.data || []);
      setSearched(true);
    } catch (err) {
      showSnack(
        err.response?.data?.message ||
          "Error al obtener el listado de clientes.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }, [filters, user, showSnack]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`api/client/eliminar/${delDlg.item.id}`);
      setClientes((prev) => prev.filter((c) => c.id !== delDlg.item.id));
      showSnack(
        `Cliente "${delDlg.item.nombre} ${delDlg.item.apellidos}" eliminado correctamente.`,
      );
      setDelDlg({ open: false, item: null });
    } catch (err) {
      showSnack(
        err.response?.data?.message || "Error al eliminar el cliente.",
        "error",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      {/* ── Header ── */}
      <div
        className="d-flex justify-content-between align-items-start flex-wrap mb-3"
        style={{ gap: 12 }}
      >
        <div>
          <h4 style={{ fontWeight: 700, color: "#1C3557" }}>
            Consulta de Clientes
          </h4>
          {searched && (
            <p className="text-muted mb-0" style={{ fontSize: 14 }}>
              {clientes.length} registro{clientes.length !== 1 ? "s" : ""}{" "}
              encontrado
              {clientes.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
        <div className="d-flex" style={{ gap: 8 }}>
          <button
            className="btn btn-secondary fw-bold d-flex align-items-center gap-1"
            style={{ borderRadius: 25, whiteSpace: "nowrap" }}
            onClick={() => history.push("/app/clientes/nuevo")}
          >
            <span className="material-icons" style={{ fontSize: 18 }}>
              person_add
            </span>
            Agregar
          </button>
          <button
            className="btn btn-outline-primary fw-semibold d-flex align-items-center gap-1"
            style={{ borderRadius: 25, whiteSpace: "nowrap" }}
            onClick={() => history.push("/app/inicio")}
          >
            <span className="material-icons" style={{ fontSize: 18 }}>
              arrow_back
            </span>
            Regresar
          </button>
        </div>
      </div>

      {/* ── Panel de filtros + tabla ── */}
      <div
        className="card border-0"
        style={{
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* Filtros */}
        <div
          className="d-flex flex-wrap align-items-center"
          style={{
            padding: "16px 20px",
            background: "#f8f9fa",
            borderBottom: "1px solid #e0e0e0",
            gap: 12,
          }}
        >
          <div className="input-group" style={{ flex: 1, minWidth: 200 }}>
            <span className="input-group-text bg-white">
              <span
                className="material-icons"
                style={{ color: "#9e9e9e", fontSize: 18 }}
              >
                person_search
              </span>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Nombre"
              name="nombre"
              value={filters.nombre}
              onChange={handleFilter}
              style={{ borderRadius: "0 20px 20px 0" }}
            />
          </div>
          <div className="input-group" style={{ flex: 1, minWidth: 200 }}>
            <span className="input-group-text bg-white">
              <span
                className="material-icons"
                style={{ color: "#9e9e9e", fontSize: 18 }}
              >
                badge
              </span>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Identificación"
              name="identificacion"
              value={filters.identificacion}
              onChange={handleFilter}
              onKeyDown={(e) => e.key === "Enter" && buscar()}
              style={{ borderRadius: "0 20px 20px 0" }}
            />
          </div>
          <button
            className="btn btn-primary d-flex align-items-center gap-1 fw-semibold"
            style={{ borderRadius: 20, height: 40, padding: "0 20px" }}
            onClick={buscar}
            disabled={loading}
          >
            {loading ? (
              <Spinner animation="border" size="sm" style={{ color: "#fff" }} />
            ) : (
              <span className="material-icons" style={{ fontSize: 18 }}>
                search
              </span>
            )}
            {loading ? "Buscando…" : "Buscar"}
          </button>
        </div>

        {/* ── Tabla ── */}
        <div className="table-responsive">
          <table className="table mb-0">
            <thead>
              <tr style={{ background: "#1C3557" }}>
                {["Identificación", "Nombre Completo", "Acciones"].map(
                  (h, i) => (
                    <th
                      key={h}
                      style={{
                        color: "#080335",
                        fontWeight: 700,
                        fontSize: 13,
                        textAlign: i === 2 ? "center" : "left",
                        border: "none",
                        padding: "14px 16px",
                      }}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {!searched ? (
                <tr>
                  <td colSpan={3} className="text-center py-5">
                    <span
                      className="material-icons d-block mb-2"
                      style={{ fontSize: 48, color: "#c5cdd8" }}
                    >
                      manage_search
                    </span>
                    <span className="text-muted">
                      Usa el buscador para consultar clientes
                    </span>
                  </td>
                </tr>
              ) : clientes.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center py-5 text-muted">
                    No se encontraron clientes con los filtros ingresados.
                  </td>
                </tr>
              ) : (
                clientes.map((c, i) => (
                  <tr
                    key={c.id}
                    style={{ background: i % 2 === 0 ? "#fff" : "#fafbfc" }}
                  >
                    <td
                      style={{
                        fontWeight: 600,
                        color: "#1C3557",
                        padding: "12px 16px",
                      }}
                    >
                      {c.identificacion}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      {c.nombre} {c.apellidos}
                    </td>
                    <td
                      className="text-center"
                      style={{ padding: "12px 16px" }}
                    >
                      <button
                        className="btn btn-sm me-2"
                        title="Editar cliente"
                        style={{
                          color: "#1C3557",
                          background: "rgba(28,53,87,0.08)",
                          borderRadius: 8,
                          border: "none",
                        }}
                        onClick={() =>
                          history.push(`/app/clientes/editar/${c.id}`)
                        }
                      >
                        <span
                          className="material-icons"
                          style={{ fontSize: 18 }}
                        >
                          edit
                        </span>
                      </button>
                      <button
                        className="btn btn-sm"
                        title="Eliminar cliente"
                        style={{
                          color: "#c62828",
                          background: "rgba(198,40,40,0.08)",
                          borderRadius: 8,
                          border: "none",
                        }}
                        onClick={() => setDelDlg({ open: true, item: c })}
                      >
                        <span
                          className="material-icons"
                          style={{ fontSize: 18 }}
                        >
                          delete
                        </span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {searched && (
          <div
            style={{
              padding: "10px 20px",
              background: "#f8f9fa",
              borderTop: "1px solid #e0e0e0",
            }}
          >
            <small className="text-muted">
              {clientes.length} cliente{clientes.length !== 1 ? "s" : ""} en
              lista
            </small>
          </div>
        )}
      </div>

      {/* ── Modal Eliminar ── */}
      <Modal
        show={delDlg.open}
        onHide={() => !deleting && setDelDlg({ open: false, item: null })}
        centered
        contentClassName="border-0"
        style={{ borderRadius: 20 }}
      >
        {/* Header rojo */}
        <div
          style={{
            background: "linear-gradient(135deg,#c62828,#e53935)",
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            borderRadius: "12px 12px 0 0",
          }}
        >
          <span
            className="material-icons"
            style={{ color: "#fff", fontSize: 28 }}
          >
            warning
          </span>
          <h6 style={{ color: "#fff", fontWeight: 700, margin: 0 }}>
            Confirmar Eliminación
          </h6>
        </div>

        <Modal.Body style={{ padding: "24px 24px 12px" }}>
          <p className="mb-2">
            ¿Estás seguro que quieres eliminar a{" "}
            <strong style={{ color: "#1C3557" }}>
              {delDlg.item?.nombre} {delDlg.item?.apellidos}
            </strong>
            ?
          </p>
          <p className="text-muted mb-0" style={{ fontSize: 14 }}>
            Esta acción no se puede deshacer.
          </p>
        </Modal.Body>

        <Modal.Footer
          style={{ padding: "12px 24px 20px", gap: 8, border: "none" }}
        >
          <button
            className="btn btn-outline-secondary fw-semibold"
            style={{ borderRadius: 20 }}
            onClick={() => setDelDlg({ open: false, item: null })}
            disabled={deleting}
          >
            Cancelar
          </button>
          <button
            className="btn fw-bold"
            style={{
              borderRadius: 20,
              background: "#e53935",
              color: "#fff",
              minWidth: 110,
            }}
            onClick={confirmDelete}
            disabled={deleting}
          >
            {deleting ? (
              <Spinner animation="border" size="sm" style={{ color: "#fff" }} />
            ) : (
              "Sí, Eliminar"
            )}
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
