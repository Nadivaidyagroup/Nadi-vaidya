// src/components/Header.jsx

import {
  Link,
  NavLink
} from "react-router-dom";

import {
  useEffect,
  useState
} from "react";

import logoUrl from "../assets/logo/logo.png";
import { OPD_TIME, todaysClinic, whatsappLink } from "../data/clinics.js";

import { TbChevronRight, TbX } from "react-icons/tb";
import "./header.css";
import NvIcon from "./NvIcon.jsx";

const menuItems = [
  { label: "Home", path: "/", icon: "home" },
  { label: "Karnal Clinic", path: "/karnal-clinic", icon: "clinic" },
  { label: "Vrindavan Clinic", path: "/vrindavan-clinic", icon: "clinic" },
  { label: "About Us", path: "/about-us", icon: "user" },
  { label: "Dosha Quiz", path: "/dosha-quiz", icon: "yoga" },
  { label: "Blog", path: "/blog", icon: "article" },
  { label: "Contact", path: "/contact-us", icon: "phone" }
];

export default function Header() {

  /*
  =========================================
  STATE
  =========================================
  */

  const [open, setOpen] =
    useState(false);

  /*
  =========================================
  BODY LOCK
  =========================================
  */

  useEffect(() => {

    if (open) {

      document.body.style.overflow =
        "hidden";

    } else {

      document.body.style.overflow =
        "auto";

    }

  }, [open]);

  /*
  =========================================
  ACTIVE CLASS
  =========================================
  */

  const navClass = ({
    isActive
  }) =>

    isActive
      ? "ct-menu-link active"
      : "ct-menu-link";

  return (

    <header className="site-header">

      {/* TOP STRIP */}
      <div className="header-top-strip">

        <div className="container">

          <div className="top-strip-inner">

            <p className="top-strip-text">
              <NvIcon n="clock" /> OPD {OPD_TIME.label} • Karnal 1–10 • Vrindavan 11–31
            </p>
            <a
              href={`tel:+91${todaysClinic().phone.replace(/\D/g, "")}`}
              className="top-call-link"
            >
              <NvIcon n="phone" /> {todaysClinic().city}: {todaysClinic().phone}
            </a>

          </div>

        </div>

      </div>

      {/* MAIN HEADER */}
      <div className="ct-header-main">

        <div className="container">

          <div className="ct-nav-row">

            {/* LEFT LOGO */}
            <div className="ct-header-branding">

              <Link
                to="/"
                onClick={() =>
                  setOpen(false)
                }
              >

                <img
                  src={logoUrl}
                  alt="Nadi Vaidya"
                />

              </Link>

            </div>

            {/* DESKTOP NAV */}
            <nav className="desktop-nav">

              <ul className="ct-main-menu">

                {menuItems.map(
                  (item) => (

                    <li
                      key={item.path}
                    >

                      <NavLink

                        end={
                          item.path === "/"
                        }

                        to={item.path}

                        className={navClass}

                      >

                        {item.label}

                      </NavLink>

                    </li>

                  )
                )}

              </ul>

            </nav>

            {/* RIGHT SIDE */}
            <div className="header-right">

              {/* STORE BUTTON */}
              <Link
                to="/appointment"
                className="header-store-btn"
              >
                Book Appointment
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                aria-label="Open menu"
                className={`mobile-toggle1 ${
                  open
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setOpen(!open)
                }
              >

                <span></span>
                <span></span>
                <span></span>

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`mobile-menu ${
          open ? "show" : ""
        }`}
      >

        {/* TOP */}
        <div className="mobile-menu-header">

          <img
            src={logoUrl}
            alt="logo"
          />

          <button
            aria-label="Close menu"
            className="mobile-close-btn"
            onClick={() =>
              setOpen(false)
            }
          >

            <TbX aria-hidden="true" />

          </button>

        </div>

        {/* LINKS */}
        <ul className="mobile-menu-links">

          {menuItems.map(
            (item) => (

              <li
                key={item.path}
              >

                <NavLink

                  end={
                    item.path === "/"
                  }

                  to={item.path}

                  className={navClass}

                  onClick={() =>
                    setOpen(false)
                  }

                >

                  <NvIcon n={item.icon} size={38} />
                  {item.label}
                  <TbChevronRight className="nv-chev" aria-hidden="true" />

                </NavLink>

              </li>

            )
          )}

        </ul>

        {/* BUTTON */}
        <Link
          to="/appointment"
          className="mobile-shop-btn"
          onClick={() => setOpen(false)}
        >
          <NvIcon n="calendar" /> Book Appointment
        </Link>

      </div>

      {/* OVERLAY */}
      <div
        className={`mobile-overlay ${
          open ? "show" : ""
        }`}
        onClick={() =>
          setOpen(false)
        }
      ></div>

    </header>

  );

}