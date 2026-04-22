import React from 'react';
import { Search, LogIn, CheckCircle, AlertTriangle } from 'lucide-react';
import styles from './Info.module.css';

const Info = () => {
  return (
    // Novamente garantimos o fade-in para manter o aplicativo visualmente coeso
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1>Como funciona a adoção?</h1>
        <p className={styles.subtitle}>Siga o passo a passo para adotar seu novo melhor amigo.</p>
      </div>

      {/* Uso de CSS Grid (la no arquivo de estilos) permite por os 3 tutoriais lado-a-lado */}
      <div className={styles.steps}>
        <div className={styles.step}>
          <div className={styles.stepNumber}>1</div>
          <div className={styles.stepIcon}><Search size={32} /></div>
          <h3>Escolha um animal</h3>
          <p>Navegue pela nossa página de animais, veja as fotos e leia as informações para encontrar o pet ideal para o seu estilo de vida.</p>
        </div>

        <div className={styles.step}>
          <div className={styles.stepNumber}>2</div>
          <div className={styles.stepIcon}><LogIn size={32} /></div>
          <h3>Faça Login</h3>
          <p>Crie uma conta ou acesse a sua para podermos ter seus dados básicos de contato para o processo de adoção.</p>
        </div>

        <div className={styles.step}>
          <div className={styles.stepNumber}>3</div>
          <div className={styles.stepIcon}><CheckCircle size={32} /></div>
          <h3>Solicite a adoção</h3>
          <p>Clique no botão "Adotar" no perfil do animal escolhido. Nossa equipe entrará em contato para uma entrevista.</p>
        </div>
      </div>

      <div className={styles.warnings}>
        <div className={styles.warningHeader}>
          <AlertTriangle size={24} className={styles.warningIcon} />
          <h2>Avisos Importantes</h2>
        </div>
        <ul className={styles.warningList}>
          <li>Adoção é um compromisso de longo prazo (10 a 15 anos para a maioria dos pets).</li>
          <li>Você terá despesas financeiras com alimentação, veterinário, vacinas e cuidados gerais.</li>
          <li>Animais precisam de tempo, atenção, passeios e muito carinho diário.</li>
          <li>Todas as adoções passam por uma análise de perfil para garantir o bem-estar do pet.</li>
        </ul>
      </div>
    </div>
  );
};

export default Info;
