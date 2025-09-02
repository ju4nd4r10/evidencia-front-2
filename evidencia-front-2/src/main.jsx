import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ComponenteUno from './components/componenteUno'
import ComponenteDos from './components/componenteDos'
import ComponenteTres from './components/componenteTres'
import "./components/css/styles.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
       <>
            <ComponenteUno />

            <section className="contenedor">
                <ComponenteTres />
                <ComponenteTres />
                <ComponenteTres />
                <ComponenteTres />
            </section>

            <ComponenteDos />
        </>
  </StrictMode>,
)
