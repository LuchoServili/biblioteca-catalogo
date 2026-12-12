const express = require('express');
const app = express();
const PORT = 3000;

// Base de datos simulada
const libros = [
    { id: 1, titulo: 'El Señor de los Anillos', stock: 5 },
    { id: 2, titulo: 'Cien años de soledad', stock: 0 },
    { id: 3, titulo: 'El Aleph', stock: 3 }
];

app.get('/api/libros', (req, res) => {
    res.status(200).json(libros);
});

// Ruta GET /api/libros/:id
app.get('/api/libros/:id', (req, res) => {
    const idBuscado = Number(req.params.id);
    const libro = libros.find(item => item.id === idBuscado);

    if (!libro || libro.stock <= 0) {
        return res.status(404).json({
            error: 'Libro no encontrado o sin stock disponible'
        });
    }

    res.status(200).json(libro);
});

app.listen(PORT, () => {
    console.log(`📚 Microservicio de Catálogo escuchando en http://localhost:${PORT}`);
});