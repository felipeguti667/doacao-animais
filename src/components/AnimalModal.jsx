import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Heart } from 'lucide-react';
import styles from './AnimalModal.module.css';

// Componente da "janela flutuante" Modal para exibir as informações completas e a galeria do animal
const AnimalModal = ({ animal, onClose }) => {
  const [mainImage, setMainImage] = useState(animal?.images?.[0] || '');

  // Adicionando um useEffect para garantir que a imagem resete corretamente caso o animal mude
  React.useEffect(() => {
    if (animal && animal.images && animal.images.length > 0) {
      setMainImage(animal.images[0]);
    }
  }, [animal]);

  // Se o animal não existir, retorna 'null' para nem renderizar o HTML da tela modal
  if (!animal) return null;

  return createPortal(
    // Overlay de fundo escurecido. Quando cliado em uma área fora do card, chamamos a prop onClose para fechar.
    <div className={styles.overlay} onClick={onClose}>
      {/* onClick.stopPropagation() impede que o clique "vaze" pro fundo e feche a tela indevidamente ao clicar na info */}
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Botão X para fechar */}
        <button className={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>

        <div className={styles.content}>
          <div className={styles.gallery}>
            {/* Foto principal sendo controlada pelo nosso estado 'mainImage'  */}
            <div className={styles.mainImageWrapper}>
              <img src={mainImage} alt={animal.name} className={styles.mainImage} />
            </div>
            {/* Miniaturas: Mapeamos todas as imagens para criar a listinha de fotos embaixo... */}
            <div className={styles.thumbnails}>
              {animal.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${animal.name} foto ${index + 1}`}
                  // Se a miniatura for igual à imagem destaque, aplicamos a classe ".active" (borda laranja no css)
                  className={`${styles.thumbnail} ${mainImage === img ? styles.active : ''}`}
                  // Ao clicar na miniatura, trocamos a foto que vai em destaque pela foto clicada
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
          </div>

          <div className={styles.details}>
            <div className={styles.header}>
              <h2>{animal.name}</h2>
              <span className={styles.badge}>{animal.category}</span>
            </div>
            <p className={styles.meta}>{animal.type} • {animal.age}</p>
            
            <div className={styles.descriptionBox}>
              <h3>Sobre mim</h3>
              {/* O longo texto de simulação */}
              <p>{animal.description}</p>
            </div>

            {/* O botão verde escuro final */}
            <button className={styles.adoptButton}>
              <Heart size={20} />
              Quero Adotar
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AnimalModal;
