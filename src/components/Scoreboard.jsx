import '../styles/Scoreboard.css'

function Scoreboard() {
  return (
    <div className='scoreboard'>
      <div class='scoreboard__current-score'>
        <p>Current Score: 0</p>
      </div>
      <div class='scoreboard__best-score'>
        <p>Best Score: 0</p>
      </div>
    </div>
  )
}

export default Scoreboard
