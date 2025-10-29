import React from "react";
import { Link, useLocation } from "react-router-dom";
import yomnaimg from "../../assets/yomna3.png";
import "./Sidebar.css";

export default function Sidebar() {
  const location = useLocation();

  return (
    <div
      className="sidebar-container bg-white shadow-sm border-end p-3"
      style={{ height: "100vh", width: "250px" }}
    >
      {/* صورة وبيانات المستخدم */}
      <div className="d-flex flex-column align-items-center">
        <img
          src={yomnaimg}
          alt="Yomna"
          className="sidebar-img"
        />
        <h5 className="mt-3 mb-1 fw-bold text-dark">Yomna Badr</h5>
        <p className="text-muted mb-5">Frontend Developer</p>
      </div>

      {/* الروابط */}
      <ul className="list-unstyled text-center">
        <li className="py-2">
          <Link
            to="/"
            className={`sidebar-link fw-semibold ${
              location.pathname === "/" ? "active" : ""
            }`}
          >
            Home
          </Link>
        </li>
        <li className="py-2">
          <Link
            to="/about"
            className={`sidebar-link fw-semibold ${
              location.pathname === "/about" ? "active" : ""
            }`}
          >
            About
          </Link>
        </li>
        <li className="py-2">
          <Link
            to="/skills"
            className={`sidebar-link fw-semibold ${
              location.pathname === "/skills" ? "active" : ""
            }`}
          >
            Skills
          </Link>
        </li>
        <li className="py-2">
          <Link
            to="/experience"
            className={`sidebar-link fw-semibold ${
              location.pathname === "/experience" ? "active" : ""
            }`}
          >
            Experience
          </Link>
        </li>
        <li className="py-2">
          <Link
            to="/work"
            className={`sidebar-link fw-semibold ${
              location.pathname === "/work" ? "active" : ""
            }`}
          >
            Work
          </Link>
        </li>
      </ul>
    </div>
  );
}
