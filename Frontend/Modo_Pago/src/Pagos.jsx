import { useState, useEffect } from 'react'

function Pagos() {
  const [pagos, setPagos] = useState([])
  const [nombre, setNombre] = useState("")
  const [detalles, setDetalles] = useState("")

  useEffect(() => {
    traerPagos()
  }, [])

  async function traerPagos() {
    await fetch('http://localhost:3000/api/pago',{
      method: 'GET',
      headers: {
        "content-type": "application/json",
      }
    })
    .then(response => response.json())
    .then(data => setPagos(data))
  }

  function crearPago(e) {
    e.preventDefault();
    fetch('http://localhost:3000/api/pago',{
      method: 'POST',
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        nombre: nombre,
        detalles: detalles
      })
    })
    traerPagos();
    setNombre("")
    setDetalles("")
  }
  function eliminarPago(id) {
    fetch('http://localhost:3000/api/pago/'+id,{
      method: 'DELETE',
      headers: {
        "content-type": "application/json",
      }
    })
    traerPagos();
  }

  return (
    <div>
      <h1>Crear Pagos</h1>
      <form onSubmit={crearPago}>
        <label>Nombre: </label>
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <label>Detalles: </label>
        <input type="text" value={detalles} onChange={(e) => setDetalles(e.target.value)} />
        <button type="submit">Crear</button>
      </form>

      <h1>Pagos</h1>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nombre</th>
            <th>Detalles</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {pagos.map((p) => (
            <tr key={p.num_pago}>
              <td>{p.num_pago}</td>
              <td>{p.nombre}</td>
              <td>{p.otros_detalles}</td>
              <td>
                <button onClick={() => eliminarPago(p.num_pago)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )

}

export default Pagos