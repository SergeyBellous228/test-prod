import dayjs from 'dayjs';
import './App.css'
import { useState } from 'react';

function App() {
  const [coal, setCoal] = useState(0);
  const [iron, setIron] = useState(0);
  const [ingot, setIngot] = useState(0);
  const [gear, setGear] = useState(0);

  function mineCoal(){
    setCoal(coal + 1);
  }

  function mineIron(){
    setIron(iron + 1);
  }

  function mineIngot() {
    if (coal >= 1 && iron >= 1) {
      setCoal(coal - 1);
      setIron(iron - 1);
      setIngot(ingot + 1);
    }
  }

  function mineGear() {
    if (ingot >= 2) {
      setIngot(ingot - 2);
      setGear(gear + 1);
    }
  }

  function reset(){
    setCoal(0);
    setIron(0);
    setIngot(0);
    setGear(0);
  }
  
  return (
    <>
      <div className="app">
        <h1>factory</h1>
        <div className="resources">
          <h3>resources</h3>
          <div className='content'>
            <div className='cont-block'>
              <h2>⚫ Вугілля: {coal}</h2>
              <button onClick={mineCoal}>
                Видобути вугілля
              </button>
            </div>
            <div className='cont-block'>
              <h2>🪨 Руда: {iron}</h2>
              <button onClick={mineIron}>
                Видобути руду
              </button>
            </div>
          </div>
        </div>

        <div className="smelting">
          <h3>smelting</h3>
          <div className='content'>
            <div className='cont-block'>
              <h2>🔶 Слитки: {ingot}</h2>
            </div>
            <div>
              <h3>1⚫ + 1🪨 =  1🔶</h3>
              <button disabled={coal < 1 || iron < 1} onClick={mineIngot}>
                🔥 Плавити
              </button>
            </div>
          </div>
        </div>

        <div className="craft">
          <h3>craft</h3>
          <div className='content'>
            <div className='cont-block'>
              <h2>⚙️ Шестерні: {gear}</h2>
            </div>
            <div>
              <h3>2🔶 = 1⚙️</h3>
              <button disabled={ingot < 2} onClick={mineGear}>
                ⚙️ Зібрати шестерню
              </button>
            </div>
          </div>
        </div>
        <button onClick={reset}>
          clear all
        </button>
      </div>
    </>
  )
}

export default App
