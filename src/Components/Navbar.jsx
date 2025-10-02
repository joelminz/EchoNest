import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../redux/slices/ThemeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const dark = useSelector((state) => state.theme.darkMode);

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Apply dark/light theme globally on body
  useEffect(() => {
    document.body.classList.toggle("bg-dark", dark);
    document.body.classList.toggle("text-light", dark);
    document.body.classList.toggle("bg-light", !dark);
    document.body.classList.toggle("text-dark", !dark);
  }, [dark]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search)}`);
      setSearch("");
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg shadow-sm sticky-top`} style={{backgroundColor: dark?'black':'white'}}
    >
      <div className="container-fluid px-4">
        <NavLink
          className="navbar-brand fw-bold text-warning fs-4 d-flex align-items-center gap-2"
          to="/"
        >
          🎵 EchoNest
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{
            borderColor: dark ? "#fff" : "#000", // border of toggler
          }}
        >
          <span
            className="navbar-toggler-icon"
            style={{
              filter: dark ? "invert(1)" : "invert(0)", // invert toggler icon color
            }}
          ></span>
        </button>

        <div
          className="collapse navbar-collapse mt-2 mt-lg-0"
          id="navbarContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink end className={`nav-link ${dark ? 'text-white' : 'text-dark'}`} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={`nav-link ${dark ? 'text-white' : 'text-dark'}`} to="/about">
                About
              </NavLink>
            </li>
          </ul>

          <form className="d-flex me-lg-3 mb-2 mb-lg-0" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search music..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-outline-warning" type="submit">
              Search
            </button>
          </form>

          <div className="d-flex align-items-center gap-2">
            <button
              className={`btn ${dark ? "btn-light" : "btn-dark"}`}
              onClick={() => dispatch(toggleTheme())}
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <NavLink to="/login" className="btn btn-warning px-3 fw-semibold">
              Login
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
