import React from 'react';

function Navbar({ setVista }) {
    return (
        <header>
            <nav className="navbar navbar-expand-sm navbar-toggleable-sm navbar-light bg-white border-bottom box-shadow mb-3">
                <div className="container-fluid">
                    <button
                        className="navbar-brand btn btn-link text-dark"
                        onClick={() => setVista('index')}
                        style={{ textDecoration: 'none', fontWeight: 'bold' }}
                    >
                        carrito-java
                    </button>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target=".navbar-collapse">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="navbar-collapse collapse d-sm-inline-flex justify-content-between">
                        <ul className="navbar-nav flex-grow-1">
                            <li className="nav-item">
                                <button className="nav-link text-dark btn btn-link" onClick={() => setVista('index')}>
                                    Inicio
                                </button>
                            </li>
                            <li className="nav-item">
                                <button className="nav-link text-dark btn btn-link" onClick={() => setVista('create')}>
                                    Agregar Producto
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;