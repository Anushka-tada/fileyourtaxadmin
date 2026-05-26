import React from "react";

function NoDataFound() {
  return (
    <div className="d-flex justify-content-center align-items-center border" style={{height:"60vh", borderRadius:"30px"}}>
        <div>
        <img src="https://cdn-icons-png.flaticon.com/256/6840/6840178.png" />
        <h3 className="text-center">No Data Found</h3>
        </div>
      
    </div>
  );
}

export default NoDataFound;
