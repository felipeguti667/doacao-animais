import React from 'react';
import styles from './About.module.css';
import { Target, Eye, HeartHandshake } from 'lucide-react';

const About = () => {
  return (
    // 'animate-fade-in' permite que o bloco exiba o conteúdo suavemente, ao invés de pular bruscamente
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1>Sobre a Instituição</h1>
        <p className={styles.subtitle}>Conheça nossa história e nosso compromisso com os animais.</p>
      </div>

      <div className={styles.content}>
        <section className={styles.intro}>
          <h2>Quem Somos</h2>
          <p>
            A <strong>Adote-me ONG</strong> é uma organização fictícia dedicada ao resgate, reabilitação e 
            adoção de animais em situação de rua ou risco. Nosso maior objetivo é encontrar lares amorosos
            e responsáveis para cada pequeno companheiro que cruza nosso caminho.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80" 
            alt="Cães resgatados" 
            className={styles.bannerImage}
          />
        </section>

        {/* Exibição dos cards estáticos (Pilares). Os ícones importados da lib 'lucide-react' funcionam como tags HTML <Target/> */}
        <section className={styles.pillars}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}><Target size={32} /></div>
            <h3>Missão</h3>
            <p>Resgatar animais em situações vulneráveis, garantindo tratamento médico, carinho e um novo lar seguro.</p>
          </div>
          <div className={styles.card}>
            <div className={styles.iconWrapper}><Eye size={32} /></div>
            <h3>Visão</h3>
            <p>Ser referência em adoção responsável e conscientizar a sociedade sobre a proteção e o bem-estar animal.</p>
          </div>
          <div className={styles.card}>
            <div className={styles.iconWrapper}><HeartHandshake size={32} /></div>
            <h3>Valores</h3>
            <p>Empatia, transparência, respeito à vida, responsabilidade e amor incondicional.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
