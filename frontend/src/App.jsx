import { useState, useEffect } from 'react'
import axios from 'axios'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [usuarios, setUsuarios] = useState([])

  // Función para obtener usuarios de la DB
  const obtenerUsuarios = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:3000/usuarios')
      setUsuarios(res.data)
    } catch (error) {
      console.error("Error al obtener datos:", error)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const manejarEnvio = async (e) => {
    e.preventDefault()
    if (!nombre || !email) return alert("Completa los campos")
    try {
      await axios.post('http://localhost:3000/usuarios', { nombre, email })
      setNombre(''); setEmail('');
      obtenerUsuarios()
    } catch (error) {
      console.error("Error al guardar:", error)
    }
  }

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Base de Datos: El Conjuro</h1>
          <p>Registro de usuarios en Aiven Cloud</p>
        </div>

        <form onSubmit={manejarEnvio} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Nombre" 
            className="counter" 
            style={{ width: '250px', textAlign: 'left', padding: '12px' }}
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            className="counter" 
            style={{ width: '250px', textAlign: 'left', padding: '12px' }}
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <button type="submit" className="counter" style={{ background: '#646cff', color: 'white', cursor: 'pointer' }}>
            Guardar en la Nube
          </button>
        </form>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>Usuarios Registrados</h2>
          <div style={{ textAlign: 'left', maxWidth: '400px', margin: 'auto' }}>
            {usuarios.map(u => (
              <p key={u.id} style={{ borderBottom: '1px solid #333', padding: '5px' }}>
                <strong>{u.nombre}</strong> - {u.email}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section id="spacer"></section>
    </>
  )
}

export default App