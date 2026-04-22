import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'

// O ReactDOM pega o nosso componente inicial do site e "injeta" ele dentro do HTML (na div com id='root')
ReactDOM.createRoot(document.getElementById('root')).render(
  // React.StrictMode ajuda a identificar problemas na aplicação durante o desenvolvimento (renderiza componentes duas vezes por segurança)
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
