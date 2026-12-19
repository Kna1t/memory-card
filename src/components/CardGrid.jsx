import '../styles/CardGrid.css'

function CardGrid() {
  const pokemon = [
    {
      id: 1,
      name: 'Bulbasaur',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png'
    },
    {
      id: 2,
      name: 'Ivysaur',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png'
    }
  ]

  return (
    <div className='card-grid'>
      {pokemon.map(pokemon => (
        <div key={pokemon.id} className='card'>
          <img src={pokemon.image} alt={pokemon.name} />
          <h3>{pokemon.name}</h3>
        </div>
      ))}
    </div>
  )
}

export default CardGrid
