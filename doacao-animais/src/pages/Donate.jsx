import React, { useState } from 'react';
import { Camera, Send, Info } from 'lucide-react';
import styles from './Donate.module.css';

const Donate = () => {
  const [formData, setFormData] = useState({
    nome: '',
    especie: '',
    raca: '',
    situacao: '',
    descricao: ''
  });
  
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nome || !formData.especie) return; // Simple validation
    console.log('Dados do animal:', formData);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setFormData({ nome: '', especie: '', raca: '', situacao: '', descricao: '' });
    }, 5000);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1>Faça uma Doação de Animal</h1>
        <p>Encontrou um animalzinho em situação de rua ou precisa doar um que foi abandonado? Cadastre os dados dele aqui para que possamos ajudar a encontrar um lar cheio de amor.</p>
      </div>

      <div className={styles.formContainer}>
        {success && (
          <div className={styles.successMessage}>
            <p><strong>Sucesso!</strong> O animal foi cadastrado em nossa fila de resgate/adoção. Entraremos em contato em breve.</p>
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          
          <div className={styles.infoAlert}>
            <Info size={24} className={styles.infoIcon} />
            <p>Por favor, forneça o máximo de preenchimento possível para facilitar a triagem. Animais de rua terão prioridade de abrigamento dependendo da nossa disponibilidade de espaço.</p>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="nome">Nome (ou apelido provisório) *</label>
            <input type="text" id="nome" value={formData.nome} onChange={handleChange} placeholder="Ex: Bob, Caramelo..." required />
          </div>

          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <label htmlFor="especie">Espécie *</label>
              <select id="especie" value={formData.especie} onChange={handleChange} required>
                <option value="">Selecione...</option>
                <option value="Cachorro">Cachorro</option>
                <option value="Gato">Gato</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="raca">Raça (se souber)</label>
              <input type="text" id="raca" value={formData.raca} onChange={handleChange} placeholder="SRD, Poodle, Siames..." />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="situacao">Situação em que foi encontrado *</label>
            <select id="situacao" value={formData.situacao} onChange={handleChange} required>
              <option value="">Selecione...</option>
              <option value="Rua/Abandonado">Encontrado na rua / Abandonado</option>
              <option value="Maus tratos">Resgatado de maus tratos</option>
              <option value="Tutor nao pode mais cuidar">Tutor não pode mais cuidar</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="descricao">Descrição e Detalhes da Saúde</label>
            <textarea 
              id="descricao" 
              rows="4" 
              value={formData.descricao} 
              onChange={handleChange} 
              placeholder="Descreva o estado do animal, se está machucado, comportamento (dócil, assustado), onde foi encontrado, etc."
            ></textarea>
          </div>

          <div className={styles.photoUpload}>
            <div className={styles.photoIcon}>
              <Camera size={32} />
            </div>
            <p>Adicionar foto do animal</p>
            <span className={styles.photoHint}>(Funcionalidade fictícia por enquanto)</span>
          </div>

          <button type="submit" className={styles.primaryButton}>
            <Send size={18} />
            Enviar Cadastro do Animal
          </button>

        </form>
      </div>
    </div>
  );
};

export default Donate;
