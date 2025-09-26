import React from "react";
import FirstPage from "./FirstPage";
function Main() {
  return (
    <div className="container">
      <div class="row">
        <div class="col">
          <div id="simple-list-item-1" className="mt-5">
            <FirstPage />
          </div>

          <div id="simple-list-item-2" className="mt-5">
            Item 2
          </div>

          <div id="simple-list-item-3" className="mt-5">
            Item 3
          </div>

          <div id="simple-list-item-4" className="mt-5">
            Item 4
          </div>

          <div id="simple-list-item-5" className="mt-5">
            Item 5
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
