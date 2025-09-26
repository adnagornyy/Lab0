import React from "react";
import first from "../img/first.png";
import second from "../img/second.png";
import third from "../img/third.png";

function Cards() {
  return (
    <div className="background-parametrics">
      <div className="container p-0">
        <div className="row m-0 card-alight-center d-flex justify-content-center align-items-center">
          <div className="col-4 p-0">
            <div className="d-flex justify-content-start align-items-center">
              <div className="img">
                <img src={first} alt="" className="rounded-40px" />
              </div>
            </div>
          </div>
          <div className="col-4 p-0">
            <div className="d-flex justify-content-center align-items-center">
              <img src={second} alt="" className="rounded-40px" />
            </div>
          </div>
          <div className="col-4 p-0">
            <div className="d-flex justify-content-end  align-items-center">
              <img src={third} alt="" className="rounded-40px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
