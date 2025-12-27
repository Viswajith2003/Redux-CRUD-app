import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { setSearchData } from "../features/userDetailsSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const alluser = useSelector((state) => state.app.users);
  return (
    <nav
      className="navbar navbar-expand-lg navbar-light shadow-sm py-3 px-5"
      style={{ backgroundColor: "lightgray" }}
    >
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          RTK
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/create">
                Create Post
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/">
                All Post ({alluser.length})
              </Link>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search by name"
              aria-label="Search"
              style={{ width: "800px" }}
              onChange={(e) => dispatch(setSearchData(e.target.value))}
            />
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
