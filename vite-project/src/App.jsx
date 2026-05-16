import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import colombiaFlagLogo from './assets/co.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [fact, setFact] = useState("");

  async function getCatFact() {
    try {
      const response = await fetch("https://catfact.ninja/fact");

      // convert response to JSON
      const data = await response.json();

      // save the fact text into state
      setFact(data.fact);
    } catch (error) {
      console.error("Error fetching cat fact:", error);
    }
  }

  // run once when component loads
  useEffect(() => {
    getCatFact();
  }, [count]);
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={colombiaFlagLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Random fact cat...</h1>
          <p><em>and a counter</em></p>
          <br></br>
          <p>{fact}</p>
        </div>
        <button
          type="button"
          className="counter"
          style = {{
            backgroundColor: count % 3 === 0 && count !== 0 ? "tomato" : "",
          }}
          onClick={() => {
            setCount((count) => count + 1)
          }}
          
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          
          <h2>Santiago Gonzalez</h2>
          <p>My first React App using Vite</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with me</h2>
          <p>My social media</p>
          <ul>
            <li>
              <a href="https://github.com/SantiGonzalez14" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://discord.com/users/333656753356931073" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
