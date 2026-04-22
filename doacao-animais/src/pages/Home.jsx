import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  // Chamamos o hook do react-router-dom: permite avançar para outras telas clicando num botão ou enviando formulário.
  const navigate = useNavigate();

  return (
    // Adicionamos classe de animação "animate-fade-in" feita lá no global.css
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.hero}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Adote um amigo, <br />
            {/* Highlight destaca o laranja vibrante da configuração */}
            <span className={styles.highlight}>transforme uma vida</span> <Heart className={styles.heartIcon} size={40} />
          </h1>
          <p className={styles.subtitle}>
            Ofereça um lar cheio de amor para animais resgatados. 
            Eles estão esperando por você!
          </p>
          {/* Botão de Call To Action: chama a função onCLick onde o Router desvia nossa tela para /animals sem atualizar página! */}
          <button 
            className={styles.ctaButton}
            onClick={() => navigate('/animals')}
          >
            Ver animais disponíveis
          </button>
        </div>
        <div className={styles.imageContainer}>
          <img 
            src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80" 
            alt="Gato e cachorro felizes" 
            className={styles.heroImage}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
