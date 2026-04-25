import React, { useState, useContext } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { Offcanvas, Dropdown } from "react-bootstrap";
import { AppContext } from "../context/AppContext";

const SIDEBAR_W = 240;
const NAV = [
  { label: "Inicio", path: "/app/inicio", icon: "home" },
  { label: "Consulta Clientes", path: "/app/clientes", icon: "people" },
];

/**
 * Shell Component - Layout principal con Navbar y Sidebar
 */
export function Shell({ children }) {
  const { user, setUser, showSnack } = useContext(AppContext);
  const history = useHistory();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const doLogout = () => {
    setUser(null);
    showSnack("Sesión cerrada correctamente.", "info");
    history.push("/login");
  };

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  const pageTitle =
    NAV.find((n) => isActive(n.path))?.label || "Panel Ejecutivo";

  /* ── Sidebar content (reutilizado en desktop y offcanvas) ── */
  const SidebarContent = () => (
    <div
      className="sb-scroll"
      style={{
        width: SIDEBAR_W,
        height: "100%",
        background: "linear-gradient(180deg,#0e1f33 0%,#1C3557 100%)",
        display: "flex",
        flexDirection: "column",
        overflow: "auto",
      }}
    >
      {/* Brand */}
      <div
        style={{
          padding: "20px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="d-flex align-items-center gap-2">
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 4,
              background: "#C9A84C",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className="material-icons"
              style={{ color: "#fff", fontSize: 22 }}
            >
              business_center
            </span>
          </div>
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                lineHeight: 1.2,
              }}
            >
              InnovaSoft S.A.
            </div>
            <div
              style={{
                color: "#C9A84C",
                fontWeight: 600,
                fontSize: 11,
                letterSpacing: 0.5,
              }}
            >
              Management Suite
            </div>
          </div>
        </div>
      </div>

      {/* User card */}
      <div
        style={{
          padding: "24px 16px",
          textAlign: "center",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            margin: "0 auto 12px",
            background: "linear-gradient(135deg,#C9A84C,#9c7e30)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            fontWeight: 700,
            color: "#fff",
            border: "3px solid rgba(201,168,76,0.4)",
            boxShadow: "0 0 0 4px rgba(201,168,76,0.1)",
          }}
        >
          {user?.username?.charAt(0)?.toUpperCase() || "U"}
        </div>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
          {user?.username}
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 11,
            marginTop: 4,
          }}
        >
          {user?.email}
        </div>
        <div
          style={{
            display: "inline-block",
            marginTop: 8,
            padding: "3px 12px",
            background: "rgba(201,168,76,0.15)",
            border: "1px solid rgba(201,168,76,0.35)",
            borderRadius: 20,
            fontSize: 11,
            color: "#C9A84C",
            fontWeight: 700,
            letterSpacing: 0.5,
          }}
        >
          ADMINISTRADOR
        </div>
      </div>

      <hr style={{ borderColor: "rgba(255,255,255,0.08)", margin: 0 }} />

      {/* Nav items */}
      <ul className="list-unstyled p-2 mb-0" style={{ flex: 1 }}>
        {NAV.map((item) => {
          const active = isActive(item.path);
          return (
            <li key={item.path} className="mb-1">
              <button
                onClick={() => {
                  history.push(item.path);
                  setMobileOpen(false);
                }}
                className="btn w-100 text-start d-flex align-items-center gap-2"
                style={{
                  borderRadius: 6,
                  background: active ? "rgba(201,168,76,0.15)" : "transparent",
                  borderLeft: active
                    ? "3px solid #C9A84C"
                    : "3px solid transparent",
                  color: active ? "#C9A84C" : "rgba(255,255,255,0.6)",
                  fontWeight: active ? 700 : 500,
                  fontSize: "0.95rem",
                  padding: "8px 12px",
                }}
              >
                <span className="material-icons" style={{ fontSize: 20 }}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* ── Desktop sidebar (oculto en móvil) ── */}
      <div
        className="d-none d-md-block"
        style={{ width: SIDEBAR_W, flexShrink: 0, height: "100vh" }}
      >
        <SidebarContent />
      </div>

      {/* ── Mobile Offcanvas ── */}
      <Offcanvas
        show={mobileOpen}
        onHide={() => setMobileOpen(false)}
        style={{ width: SIDEBAR_W }}
        className="p-0"
      >
        <Offcanvas.Body className="p-0" style={{ height: "100%" }}>
          <SidebarContent />
        </Offcanvas.Body>
      </Offcanvas>

      {/* ── Columna principal ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          overflow: "hidden",
        }}
      >
        {/* Navbar */}
        <nav
          style={{
            background: "#fff",
            borderBottom: "1px solid #e8e8e8",
            minHeight: 64,
            padding: "0 16px",
            zIndex: 1100,
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          }}
        >
          {/* Hamburger (solo móvil) */}
          <button
            className="btn d-md-none"
            style={{ color: "#1C3557", padding: "4px 8px" }}
            onClick={() => setMobileOpen(true)}
          >
            <span className="material-icons">menu</span>
          </button>

          {/* Barra dorada + título */}
          <div
            style={{
              width: 4,
              height: 24,
              background: "#C9A84C",
              borderRadius: 2,
              marginRight: 6,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontWeight: 700,
              fontSize: 18,
              color: "#1C3557",
              flex: 1,
            }}
          >
            {pageTitle}
          </span>

          {/* Nombre del usuario (oculto en xs) */}
          <div className="d-none d-sm-flex align-items-center gap-1 me-2">
            <span
              className="material-icons"
              style={{ fontSize: 18, color: "#1C3557" }}
            >
              person
            </span>
            <span style={{ fontWeight: 600, color: "#1C3557", fontSize: 14 }}>
              {user?.username}
            </span>
          </div>

          {/* Avatar con dropdown */}
          <Dropdown align="end">
            <Dropdown.Toggle
              as="button"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#C9A84C,#9c7e30)",
                  color: "#fff",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                }}
              >
                {user?.username?.charAt(0)?.toUpperCase() || "U"}
              </div>
            </Dropdown.Toggle>

            <Dropdown.Menu
              style={{ borderRadius: 10, marginTop: 6, minWidth: 200 }}
            >
              {/* <div
                className="px-3 py-2"
                style={{ borderBottom: "1px solid #f0f0f0" }}
              >
                <div style={{ fontWeight: 700, color: "#1C3557", fontSize: 14 }}>
                  {user?.username}
                </div>
                <div style={{ color: "#888", fontSize: 12 }}>{user?.email}</div>
              </div> */}
              <Dropdown.Item
                onClick={doLogout}
                className="d-flex align-items-center gap-2 mt-1"
              >
                <span className="material-icons" style={{ fontSize: 18 }}>
                  logout
                </span>
                Cerrar Sesión
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </nav>

        {/* Contenido de página */}
        <div
          className="ct-scroll"
          style={{
            flex: 1,
            overflow: "auto",
            padding: 24,
            background: "#f0f2f5",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
