import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Sidebar({ playlists = [] }) {
  const dark = useSelector((state) => state.theme.darkMode);

  const sidebarStyle = {
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "dark",
    minHeight: "100vh",
    width: "220px",
    padding: "20px",
    boxShadow: dark
      ? "2px 0px 15px rgba(255,255,255,0.2)"
      : "2px 0px 15px rgba(0,0,0,0.2)",
    position: "relative",
    top: 0,
    left: 0,
  };

  const linkStyle = {
    display: "block",
    padding: "10px 0",
    color: dark ? "#fff" : "#000",
    textDecoration: "none",
  };

  const activeStyle = {
    fontWeight: "bold",
    color: "#ffc107", // yellow highlight
  };

  return (
    <div style={sidebarStyle}>
      <h4 className="mb-4">Menu</h4>

      <NavLink to="/trending" style={linkStyle} activeStyle={activeStyle}>
        📈 Trending
      </NavLink>
      <hr />

      <NavLink to="/favorites" style={linkStyle} activeStyle={activeStyle}>
        ❤️ Favorites
      </NavLink>

      
      <hr />
     

      <h5 className="mb-3">Playlists</h5>
      <hr />
      {playlists.length === 0 && <p>No playlists yet</p>}

      {playlists.map((pl) => (
        <NavLink
          key={pl._id || pl.name}
          to={`/playlist/${pl._id || pl.name}`}
          style={linkStyle}
          activeStyle={activeStyle}
        >
          🎵 {pl.name}
        </NavLink>
      ))}

      <button
        className={`btn mt-3 ${dark ? "btn-light" : "btn-dark"}`}
        style={{ width: "100%" }}
        onClick={() => alert("Create playlist functionality")}
      >
        + Create Playlist
      </button>
    </div>
  );
}
