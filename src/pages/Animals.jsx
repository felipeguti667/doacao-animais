import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import animalsData from '../data/animals.json';
import AnimalCard from '../components/AnimalCard';
import AnimalModal from '../components/AnimalModal';
import styles from './Animals.module.css';

const Animals = () => {
  // useState salva no componente algo dinâmico: Começamos a lista de bichos vazia (array [])
  const [animals, setAnimals] = useState([]);
  // Busca digitada no Input (vazia por padrão)
  const [searchTerm, setSearchTerm] = useState('');
  // Categoria de porte da caixa de seleção (começa em 'todos' que não faz filtro)
  const [filterCategory, setFilterCategory] = useState('todos');
  // Aqui determinamos se um Modal foi aberto: Guarda os dados do Animal clicado, se null janela fecha!
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  // UseEffect é invocado 1 ÚNICA VEZ loga ao renderizar a tela pela primeira vez. 
  // Semelhante à um construtor de página pronta, aqui carregariamos uma "fetch API", mas estamos usando o JSon base.
  useEffect(() => {
    // "Baixa" os animais e aplica dentro da variável de estado
    setAnimals(animalsData);
  }, []);

  // Lógica de Filtro Complexa: Rodamos um .filter em toda lista base
  const filteredAnimals = animals.filter(animal => {
    // Normalizar string (remover acentos) para facilitar busca
    const normalizeStr = (str) => str ? str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() : '';
    
    const searchNormalized = normalizeStr(searchTerm);
    
    // Se digitam algo, verificamos Nome, Tipo OU Categoria (Porte)
    const matchesSearch = normalizeStr(animal.name).includes(searchNormalized) || 
                          normalizeStr(animal.type).includes(searchNormalized) ||
                          normalizeStr(animal.category).includes(searchNormalized);
    
    // Além do input, se o combo box NÃO for igual a todos, checamos se for idêntico ao porte exato do Animal.
    const matchesCategory = filterCategory === 'todos' || normalizeStr(animal.category) === normalizeStr(filterCategory);
    
    // Se passou na busca pelo texto e além disso seu Porte atende a condição exigida pela caixa list filter -> Ele foi filtrado (TRUE)!
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1>Animais para Adoção</h1>
        <p>Encontre o seu novo melhor amigo entre os {filteredAnimals.length} animais disponíveis.</p>
      </div>

      <div className={styles.controls}>
        {/* Barra de pesquisa visual (Input Field) */}
        <div className={styles.searchBar}>
          <Search className={styles.searchIcon} size={20} />
          {/* Pegar do teclado: cada letra vira o (e.target.value) que injetamos usando o setTerm direto nos estados locais. */}
          <input 
            type="text" 
            placeholder="Buscar por nome ou tipo (ex: Gato, Thor)" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className={styles.filterGroup}>
          <Filter className={styles.filterIcon} size={20} />
          {/* Dropdown com opções de categorias! Quando alterar, gravamos no Estado filterCategory a Nova Opção escolhida. */}
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="todos">Todos os portes</option>
            <option value="pequeno">Porte Pequeno</option>
            <option value="médio">Porte Médio</option>
            <option value="grande">Porte Grande</option>
          </select>
        </div>
      </div>

      {/* Se após toda a filtragem matemática existirem Animais (lenght > 0), desenhamos na tela, se falso passamos pro vazio (:) */}
      {filteredAnimals.length > 0 ? (
        <div className={styles.grid}>
          {filteredAnimals.map(animal => (
            // Injetamos e criamos 1 "Card" visual para cada registro restante: usando Componente Isolado!
            // Para poder ser "Abrível", passamos a Função "SetSelected" (Mãe), sendo engatilhada pelo "onSelect"/Filho (Card onClick).
            <AnimalCard 
              key={animal.id} 
              animal={animal} 
              onSelect={setSelectedAnimal}
            />
          ))}
        </div>
      ) : (
        // Caso filtro resulte vazio...
        <div className={styles.emptyState}>
          <h3>Nenhum animal encontrado</h3>
          <p>Tente ajustar os filtros de busca para encontrar o que procura.</p>
        </div>
      )}

      {/* Condicional: Se houver dados dentro do "Selected animal" (alguém clicou ver Mais no elemento filho CArd), chamamos e rendrizamos o MODAL VISUAL recebendo a prop. */}
      {selectedAnimal && (
        <AnimalModal 
          animal={selectedAnimal} 
          onClose={() => setSelectedAnimal(null)} // Botão Fechar/x só atribui "null" e destrói o Modal
        />
      )}
    </div>
  );
};

export default Animals;
