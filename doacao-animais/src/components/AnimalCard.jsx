import React from 'react';
import styles from './AnimalCard.module.css';

// Recebemos 'animal' (os dados do pet) e 'onSelect' (a função que o componente pai passará quando clicarmos no botão) como propriedades (props)
const AnimalCard = ({ animal, onSelect }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        {/* Mostra a primeira imagem [0] salva no array de imagens do bicho */}
        <img src={animal.images[0]} alt={animal.name} className={styles.image} />
        {/* Uma tag (badge) estilizada exibindo o porte do animal (ex: pequeno) */}
        <span className={styles.badge}>{animal.category}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{animal.name}</h3>
        {/* Informações básicas: Tipo (Cachorro/Gato) e a Idade */}
        <p className={styles.type}>{animal.type} • {animal.age}</p>
        {/* Ao clicar no botão, invocamos a função onSelect passando esse próprio 'animal' de volta pro pai - para abrir a Modal */}
        <button className={styles.button} onClick={() => onSelect(animal)}>
          Ver mais
        </button>
      </div>
    </div>
  );
};

export default AnimalCard;
