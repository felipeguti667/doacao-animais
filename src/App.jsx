import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Info from './pages/Info';
import Login from './pages/Login';
import Animals from './pages/Animals';
import Help from './pages/Help';
import Donate from './pages/Donate';

// O componente App é a "raiz" (ponto de entrada) da nossa aplicação no quesito rotas.
function App() {
  return (
    // BrowserRouter permite a navegação entre páginas sem recarregar o navegador (Single Page Application)
    <BrowserRouter>
      {/* O componente Layout envolve (wrap) as rotas, fazendo com que a Sidebar seja exibida em todas as telas */}
      <Layout>
        {/* Routes é onde definimos quais URLs chamam quais Telas (Componentes) */}
        <Routes>
          {/* Rota principal, quando acessamos apenas "/" ele renderiza a página Home */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/info" element={<Info />} />
          <Route path="/login" element={<Login />} />
          <Route path="/animals" element={<Animals />} />
          <Route path="/help" element={<Help />} />
          <Route path="/donate" element={<Donate />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
