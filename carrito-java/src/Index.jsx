import 'bootstrap/dist/css/bootstrap.min.css';
function Index({ productos, setVista, setIdAEliminar }) {

    const total = productos.reduce((sum, p) => sum + Number(p.precio), 0);

    const handleEliminar = (id) => {
        setIdAEliminar(id);
        setVista('delete');
    };

    return (
        <div className="container mt-4">
            <h1 className="display-4">Productos</h1>
            <p>
                <button className="btn btn-primary" onClick={() => setVista('create')}>
                    Crear nuevo producto
                </button>
            </p>
            <table className="table table-striped table-hover border-top">
                <thead>
                    <tr>
                        <th>Nombre del Producto</th>
                        <th>Precio (MXN)</th>
                        <th className="text-end">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((p) => (
                        <tr key={p.id}>
                            <td>{p.nombre}</td>
                            <td>${p.precio}</td>
                            <td className="text-end">
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => { setIdAEliminar(p.id); setVista('delete'); }}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Index;