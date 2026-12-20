// src/admin/components/Sidebar.jsx

import {
  NavLink,
  useNavigate
} from "react-router-dom";

import {
  useState
} from "react";

import axios from "axios";

import "./sidebar.css";
import { TbMenu2 } from "react-icons/tb";
import NvIcon from "../../components/NvIcon.jsx";

export default function Sidebar() {

  /*
  =========================================
  NAVIGATE
  =========================================
  */

  const navigate =
    useNavigate();

  /*
  =========================================
  MOBILE MENU
  =========================================
  */

  const [open, setOpen] =
    useState(false);

  /*
  =========================================
  ADMIN DATA
  =========================================
  */

  const adminData =

    JSON.parse(
      localStorage.getItem("admin")
    ) || {};

  /*
  =========================================
  LOGOUT
  =========================================
  */

  const handleLogout =
    async () => {

      try {

        /*
        =========================================
        API LOGOUT
        =========================================
        */

        const response =
          await axios.post(
            "/api/admin/logout.php"
          );

        console.log(
          response.data
        );

      } catch (error) {

        console.error(
          "Logout Error:",
          error
        );

      } finally {

        /*
        =========================================
        CLEAR STORAGE
        =========================================
        */

        localStorage.removeItem(
          "admin"
        );

        /*
        =========================================
        CLOSE MOBILE MENU
        =========================================
        */

        setOpen(false);

        /*
        =========================================
        REDIRECT
        =========================================
        */

        navigate(
          "/admin/login"
        );

      }

    };

  /*
  =========================================
  ACTIVE CLASS
  =========================================
  */

  const navClass = ({
    isActive
  }) =>

    isActive

      ? "sidebar-link active"

      : "sidebar-link";

  /*
  =========================================
  RETURN
  =========================================
  */

  return (

    <>

      {/* MOBILE TOGGLE */}
      <button
        className={`mobile-toggle ${open ? "active" : ""}`}
        onClick={() =>
          setOpen(!open)
        }
        aria-label="Toggle Sidebar"
      >

        <TbMenu2 aria-hidden="true" />

      </button>

      {/* SIDEBAR */}
      <aside
        className={`modern-sidebar ${open ? "open" : ""}`}
      >

        {/* HEADER */}
        <div className="sidebar-header">

          <div className="sidebar-logo">

            <div className="logo-circle">

              <NvIcon n="stethoscope" size={52} />

            </div>

            <div>

              <h2>
                Nadi Vaidya
              </h2>

              <span>
                Admin Panel
              </span>

            </div>

          </div>

        </div>

        {/* PROFILE */}
     

        {/* NAVIGATION */}
        <div className="sidebar-nav">

          <p className="nav-title">

            MAIN MENU

          </p>

          <nav>

            <NavLink
              to="/admin/dashboard"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >

              <span className="nav-icon">
                <NvIcon n="chart-bar" />
              </span>

              Dashboard

            </NavLink>

            <NavLink
              to="/admin/blogs"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >

              <span className="nav-icon">
                <NvIcon n="notes" />
              </span>

              Blogs

            </NavLink>

            <NavLink
              to="/admin/add-blog"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >

              <span className="nav-icon">
                <NvIcon n="plus" />
              </span>

              Add Blog

            </NavLink>

            <NavLink
              to="/admin/appointments"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >
              <span className="nav-icon">
                <NvIcon n="calendar" />
              </span>
              Appointments
            </NavLink>

            <NavLink
              to="/admin/stats"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >
              <span className="nav-icon">
                <NvIcon n="chart-line" />
              </span>
              Visitors
            </NavLink>

            <NavLink
              to="/admin/contact-forms"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >

              <span className="nav-icon">
                <NvIcon n="inbox" />
              </span>

              Contact Forms

            </NavLink>

            <NavLink
              to="/admin/nadi-forms"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >

              <span className="nav-icon">
                <NvIcon n="heartbeat" />
              </span>

              Nadi Forms

            </NavLink>

            <NavLink
              to="/admin/dosha-forms"
              className={navClass}
              onClick={() =>
                setOpen(false)
              }
            >

              <span className="nav-icon">
                <NvIcon n="yoga" />
              </span>

              Dosha Forms

            </NavLink>

          </nav>

        </div>

        {/* FOOTER */}
        <div className="sidebar-footer">

          <button
            className="sidebar-logout-btn"
            onClick={handleLogout}
          >

            <NvIcon n="logout" /> Logout

          </button>

        </div>

      </aside>

      {/* OVERLAY */}
      {open && (

        <div
          className="sidebar-overlay"
          onClick={() =>
            setOpen(false)
          }
        />

      )}

    </>

  );

}