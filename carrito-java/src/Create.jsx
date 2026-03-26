import { useState } from 'react';

function Create({ productos, setProductos, setVista }) {
    const [nombreInput, setNombreInput] = useState('');
    const [precioInput, setPrecioInput] = useState('');

    const handleGuardar = () => {
        if (!nombreInput.trim() || !precioInput) {
            alert('Por favor completa todos los campos');
            return;
        }

        const nuevoProducto = {
            id: Date.now(), // ID único basado en timestamp
            nombre: nombreInput,
            precio: parseFloat(precioInput)
        };

        setProductos([...productos, nuevoProducto]);
        setVista('index');
    };

    return (
        <div className="container mt-4" style={{ maxWidth: '600px' }}>
            <h1 className="mb-4">Crear Nuevo Producto</h1>

            <div className="mb-3">
                <label htmlFor="nombre" className="form-label">Nombre del Producto</label>
                <input
                    type="text"
                    className="form-control"
                    id="nombre"
                    value={nombreInput}
                    onChange={(e) => setNombreInput(e.target.value)}
                    required
                />
            </div>

            <div className="mb-3">
                <label htmlFor="precio" className="form-label">Precio</label>
                <input
                    type="number"
                    className="form-control"
                    id="precio"
                    step="0.01"
                    min="0"
                    value={precioInput}
                    onChange={(e) => setPrecioInput(e.target.value)}
                    required
                />
            </div>

            <div className="d-grid gap-2 d-sm-flex justify-content-sm-end">
                <button
                    onClick={handleGuardar}
                    className="btn btn-primary"
                >
                    Guardar Producto
                </button>
                <button
                    onClick={() => setVista('index')}
                    className="btn btn-secondary"
                >
                    Cancelar
                </button>
            </div>
        </div>
    );
}

export default Create;