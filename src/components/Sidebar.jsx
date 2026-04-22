import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Info, ShieldQuestion, LogIn, PawPrint, Menu, X, HeartHandshake, Gift } from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  // useState: Cria o estado da barra Lateral (aberta = true, fechada = false). Inicializa true por padrão na versão desktop.
  const [isOpen, setIsOpen] = useState(true);

  // Função para checar a situação e inverter o estado
  const toggleSidebar = () => setIsOpen(!isOpen);

  // Array (lista) estruturada para criar os nossos links do Menu. Isso evita replicar o mesmo HTML e deixa limpo.
  const links = [
    { to: '/', label: 'Início', icon: <Home size={20} /> },
    { to: '/about', label: 'Sobre a Instituição', icon: <ShieldQuestion size={20} /> },
    { to: '/info', label: 'Informações do Site', icon: <Info size={20} /> },
    { to: '/login', label: 'Login', icon: <LogIn size={20} /> },
    { to: '/animals', label: 'Animais para Adoção', icon: <PawPrint size={20} /> },
    { to: '/help', label: 'Formas de Ajudar', icon: <HeartHandshake size={20} /> },
    { to: '/donate', label: 'Faça uma Doação', icon: <Gift size={20} /> },
  ];

  return (
    // React Fragmment ("<> </>"): Usado quando precisamos de vários elementos raízes juntos sem sujar o HTML com Divs inúteis.
    <>
      {/* Botão extra flutuante que só aparece no mobile (css se encarrega disso), serve para abrir o menu em telas pequenas */}
      <button className={styles.mobileToggle} onClick={toggleSidebar}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Nossa tag "Asside" - se isOpen for true, passamos a classe "open", senão "closed". O css aplica o tamanho adequado. */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}>
        <div className={styles.header}>
          <div className={styles.logoInfo}>
            <PawPrint className={styles.logoIcon} size={32} />
            {/* Se estiver aberto, exibe o logo escrito. Senão o menu "recolhe" a palavra */}
            {isOpen && <h2>Adote-me</h2>}
          </div>
          {/* Botão de hamburguer para recolher no estilo desktop */}
          <button className={styles.desktopToggle} onClick={toggleSidebar}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className={styles.nav}>
          {/* Map percorre o array 'links' e preenche as tags HTML com os valores pra montar o layout final menu. */}
          {links.map((link) => (
            // NavLink é superior à TAG <a href> porque ele muda de página sem recarregar e já tem o recurso isActive!
            <NavLink
              key={link.to}
              to={link.to}
              // O próprio "NavLink" avisa se a página é atual ({isActive}). 
              // Usamos isso para pintar de laranja (styles.active) o menu aonde o usuário estiver.
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
              title={!isOpen ? link.label : ''}
            >
              <span className={styles.icon}>{link.icon}</span>
              {/* Esconde os textos quando o menu do desktop encolher a janela */}
              {isOpen && <span className={styles.label}>{link.label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
