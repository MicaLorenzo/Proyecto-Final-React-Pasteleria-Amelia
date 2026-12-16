function Item({ producto }) {
    return (
        <article className="tarjeta">
            <img src={producto.imagen} alt={producto.nombre} />
            <h3>{producto.nombre}</h3>
            <p className="precio">${producto.precio.toLocaleString('es-AR')}</p>
        </article>
    );
}

export default Item;