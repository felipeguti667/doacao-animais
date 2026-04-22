import React from 'react';
import Sidebar from './Sidebar';
import styles from './Layout.module.css';

// O Layout é um componente container ("embrulho"). Ele é projetado para receber "filhos" (children)
// que representam a página atual (Home, About, Animals, etc).
const Layout = ({ children }) => {
  return (
    // 'layout' define o container pai responsivo
    <div className={styles.layout}>
      {/* O menu sempre vai estar presente na tela, por isso declaramos ele fixo aqui */}
      <Sidebar />
      {/* Esta tag html5 apenas representa semanticamente o conteúdo central */}
      <main className={styles.mainContent}>
        {/* Aqui é onde a "Mágica" das rotas do React injetam o componente da respectiva tela acessada */}
        <div className={styles.container}>{children}</div>
      </main>
    </div>
  );
};

export default Layout;
