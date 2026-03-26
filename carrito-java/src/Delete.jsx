function Delete({ productos, setProductos, idAEliminar, setVista }) {

    const producto = productos.find(p => p.id === idAEliminar);

    const handleConfirmar = () => {
        const nuevosProductos = productos.filter(p => p.id !== idAEliminar);
        setProductos(nuevosProductos);
        setVista('index');
    };

    return (
        <div className="container mt-4" style={{ maxWidth: '600px' }}>
            <h1 className="mb-4">Eliminar Producto</h1>

            <div className="card border-danger">
                <div className="card-body">
                    <p className="fs-5">Seguro que deseas eliminar este producto?</p>
                    <p className="fw-bold fs-4">{producto?.nombre}</p>
                </div>
            </div>

            <div className="d-flex gap-2 mt-4">
                <button
                    onClick={handleConfirmar}
                    className="btn btn-danger w-50"
                >
                    Si, eliminar
                </button>
                <button
                    onClick={() => setVista('index')}
                    className="btn btn-secondary w-50"
                >
                    Cancelar
                </button>
            </div>
        </div>
    );
}

export default Delete;