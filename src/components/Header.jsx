import React from "react";

function Header() {
  return (
    <div className="container">
      <nav class="navbar navbar-expand-lg bg-light">
        <div class="container-fluid ps-0">
          <a class="navbar-brand" href="#">
            Navbar
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <a class="nav-link" href="#simple-list-item-1">
                  Услуги
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#simple-list-item-2">
                  Цены
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#simple-list-item-3">
                  Проекты
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#simple-list-item-4">
                  О нас
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#simple-list-item-5">
                  Контакты
                </a>
              </li>
            </ul>
            <form class="d-flex">Hey</form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
