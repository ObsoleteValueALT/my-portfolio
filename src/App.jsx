import './App.css'
import '../src/assets/witches_sabbath.jpg'
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Food from "./components/Food.jsx"
import Card from "./components/Card.jsx"
import AboutMeCard from "./components/AboutMeCard.jsx"
import InterestCard from "./components/InterestCard.jsx"

function App() {
  const yourName = "Finnegan";
  const favColor = "Crimson Red"
  const currentYear = 2026;
  return (
    <div>
      <Header/>
      <h1>Hello, React!</h1>
      <h2>My name is {yourName}</h2>
      <p>I'm learning React in {currentYear}.</p>
      <p>My favorite color is <span style={{color:"#990011"}}>{favColor}</span>.</p>
      <br/>
      <Card/>
      <br/>
      <br/>
      <AboutMeCard/>
      <br/>
      <br/>
      <InterestCard/>
      <br/>
      <p>I'm excited to build:
        <ul>
          <li>Interactive Sites</li>
          <li>Pages updatd in real-time</li>
          <li>Archive for past projects</li>
        </ul>
      </p>
      <p>This is my first React component!</p>
      <br/>
      <p>And this is "Witches' Sabbath", <br/>painted by Francisco Goya in 1789</p>
      <img src='../src/assets/witches_sabbath.jpg' height="25%" width="25%" />
      <Food/>
      <Footer/>
    </div>
  );
}
export default App;
