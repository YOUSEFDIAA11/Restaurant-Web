import './App.css'
import About from './Components/About/About'
import Healthy from './Components/Healthy/Healthy'
import Hero from './Components/Hero/Hero'
import Navbar from './Components/Navbar/Navbar'
import Whyus from './Components/Whyus/Whyus'
import Healthy2 from './Components/Healthy2/Healthy'
import Footer from './Components/Footer/Footer'
import Popup from './Components/Popup/Popup'
import { useState, useEffect  } from 'react'

function App() {
  const [Toggle, setToggle] = useState(false)
  const popup = () =>{
        setToggle(!Toggle)
    } 
    useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (Toggle) {
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";
    }

    return () => {
        html.style.overflow = "";
        body.style.overflow = "";
    };
}, [Toggle]);
  return (
    <>
      <Navbar popup={popup}/>
      <Hero />
      <Healthy />
      <Whyus />
      <About popup={popup}/>
      <Healthy2 />
      <Footer />
      <Popup Toggle={Toggle} popup={popup}/>
    </>
  )
}

export default App
