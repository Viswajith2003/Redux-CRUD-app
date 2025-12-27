import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { showUser, deleteUser } from "../features/userDetailsSlice";
import CustomModel from "./CustomModel";
import { Link } from "react-router-dom";

const Read = () => {
  const dispatch = useDispatch();
  const [id, setId] = useState();

  const [showPopup, setShowPopup] = useState(false);
  const { users, loading, searchData } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(showUser());
  }, []);

  // Handle delete with confirmation
  const handleDelete = (userId, userName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${userName}"`
    );

    if (confirmDelete) {
      dispatch(deleteUser(userId));
    }
  };

  // Filter users based on search
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchData.toLowerCase())
  );

  if (loading) {
    return <h2 style={{textAlign:"center", marginTop:"200px"}}> Loading</h2>;
  }
  return (
    <div
      className="d-flex flex-column justify-content-center"
      style={{ textAlign: "center" }}
    >
      {showPopup && (
        <CustomModel
          id={id}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
        />
      )}
      <h2>All Posts</h2>
      <br />
      <br />
      <div className="d-flex flex-wrap justify-content-center">
        {filteredUsers && filteredUsers.length > 0 ? (
          filteredUsers.map((ele) => (
            <div className="card m-2 w-50 mx-auto">
              <div className="card-body">
                <h5 className="card-title">{ele.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{ele.email}</h6>
                <p className="card-text">{ele.age}</p>
                <button
                  className="card-link"
                  onClick={() => [setId(ele.id), setShowPopup(true)]}
                >
                  View
                </button>
                <Link to={`/edit/${ele.id}`} className="card-link">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(ele.id, ele.name)}
                  className="card-link btn btn-link text-danger p-0"
                  style={{ textDecoration: "none" }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="alert alert-info">No users found</div>
        )}
      </div>
    </div>
  );
};

export default Read;
