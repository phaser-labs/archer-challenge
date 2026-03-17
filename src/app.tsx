import { questionsDataArquery } from './data/data-game-arquery';
import { GameSimpleArquery } from './game-simple-arquery';

function App() {
  return (
    <div id="app">
      <GameSimpleArquery
        questions={questionsDataArquery}
        onResult={(result) => {
          console.log(result);
        }}
        gameId="game-ova"
      />
    </div>
  );
}

export default App;
