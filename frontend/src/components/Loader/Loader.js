import React from "react";

function Loader() {
  return (
    <div className="loader-container">

      <div className="loader"></div>

      <h2>Loading...</h2>

      <p>Please wait while we fetch the data.</p>

    </div>
  );
}

export default Loader;