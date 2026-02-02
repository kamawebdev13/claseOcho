const peliculas = [
    { titulo: "Aventura Espacial", edadMinima: 12, precio: 8.5, esEstreno: true },
    { titulo: "Comedia Local", edadMinima: 0, precio: 6.0, esEstreno: false },
    { titulo: "Drama Histórico", edadMinima: 16, precio: 7.25, esEstreno: false },
    { titulo: "Terror Nocturno", edadMinima: 18, precio: 9.0, esEstreno: true }
];

const generarCartelera = (lista, edadUsario,) => {
    return lista.map(peli => {

        let PrecioFinal = peli.precio

        // logica de precios

        if (peli.esEstreno) {
            precioFinal = pelicula.precio * 1.20

        }
        let acceso = edadUsario >= peli.edadMinima ? 'Permitido' : 'Denegado'
        return {
            titulo: peli.titulo,
            precioTotal: precioFinal.toFixed(2),
            estadoAcceso: acceso
        }

    })

}


const edadAlumno = 17

const carteleraHoy = generarCartelera(peliculas)

console.table(carteleraHoy)