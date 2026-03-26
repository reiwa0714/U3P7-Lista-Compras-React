import { useState, useEffect } from 'react';
import Index from './Index';
import Create from './Create';
import Delete from './Delete';

import './App.css';

function App() {
   
    const [productos, setProductos] = useState(() => {
        const productosGuardados = localStorage.getItem('productos');
        return productosGuardados ? JSON.parse(productosGuardados) : [];
    });

    
    const [vista, setVista] = useState('index');
    const [idAEliminar, setIdAEliminar] = useState(null);

    
    useEffect(() => {
        localStorage.setItem('productos', JSON.stringify(productos));
    }, [productos]);

    return (
        <div className="d-flex flex-column min-vh-100">
           
            <header>
                <nav className="navbar navbar-expand-sm navbar-toggleable-sm navbar-light bg-white border-bottom box-shadow mb-3">
                    <div className="container-fluid">
                        <button
                            className="navbar-brand btn btn-link text-dark fw-bold"
                            onClick={() => setVista('index')}
                            style={{ textDecoration: 'none' }}
                        >
                            carrito-java
                        </button>
                        <div className="navbar-collapse d-sm-inline-flex justify-content-between">
                            <ul className="navbar-nav flex-grow-1">
                                <li className="nav-item">
                                    <button className="nav-link text-dark btn btn-link" onClick={() => setVista('index')}>
                                        Home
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

            
            <main role="main" className="container pb-3 flex-grow-1">
                {vista === 'index' && (
                    <Index
                        productos={productos}
                        setVista={setVista}
                        setIdAEliminar={setIdAEliminar}
                    />
                )}
                {vista === 'create' && (
                    <Create
                        productos={productos}
                        setProductos={setProductos}
                        setVista={setVista}
                    />
                )}
                {vista === 'delete' && (
                    <Delete
                        productos={productos}
                        setProductos={setProductos}
                        idAEliminar={idAEliminar}
                        setVista={setVista}
                    />
                )}
            </main>

            
            <footer className="border-top footer text-muted py-3 bg-light">
                <div className="container text-center">
                    &copy; 2026 - carrito-java - Brandon Rentería
                </div>
            </footer>
        </div>
    );
}

export default App;