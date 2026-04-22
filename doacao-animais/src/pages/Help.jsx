import React from 'react';
import { Heart, Users, Briefcase, Star } from 'lucide-react';
import styles from './Help.module.css';

const Help = () => {
  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1>Formas de Ajudar</h1>
        <p>Sua ajuda transforma vidas. Escolha a melhor forma de contribuir com a nossa causa.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.iconWrapper}><Heart size={32} /></div>
          <h3>Ser Sócio</h3>
          <p>Contribua mensalmente com qualquer valor e torne-se um sócio do nosso projeto, ajudando a manter nossa estrutura.</p>
          <button className={styles.button}>Saiba mais</button>
        </div>

        <div className={styles.card}>
          <div className={styles.iconWrapper}><Users size={32} /></div>
          <h3>Voluntariado</h3>
          <p>Doe seu tempo e carinho. Precisamos de ajuda na limpeza, alimentação, passeios e eventos de adoção.</p>
          <button className={styles.button}>Inscrever-se</button>
        </div>

        <div className={styles.card}>
          <div className={styles.iconWrapper}><Briefcase size={32} /></div>
          <h3>Empresas de Suporte</h3>
          <p>Seja uma empresa parceira! Recebemos doações de ração, medicamentos e apoio financeiro de instituições.</p>
          <button className={styles.button}>Ver Detalhes</button>
        </div>

        <div className={styles.cardHighlight}>
          <div className={styles.iconWrapperHighlight}><Star size={32} /></div>
          <h3>Melhor Amigo</h3>
          <p>Nesta modalidade você contribui com apenas <strong>R$ 20 mensais</strong>. Em troca de ajudar os animais, você recebe notícias, fotos exclusivas do dia-a-dia e atualizações dos seus afilhados.</p>
          <button className={styles.buttonHighlight}>Quero ser um Melhor Amigo!</button>
        </div>
      </div>
    </div>
  );
};

export default Help;
