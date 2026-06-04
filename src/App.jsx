import { useState, useRef, useEffect } from "react";
// import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";
import OurWork from "./components/OurWork";
import Teams from "./components/Teams";
import ContactUs from "./components/ContactUs";
import {Toaster} from 'react-hot-toast';
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );
  const outlineRef = useRef(null);
  const dotRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({x:0,y:0})

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouse.current.x = event.clientX;
      mouse.current.y = event.clientY;
    };
    
    document.addEventListener("mousemove", handleMouseMove);
    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.15;
      position.current.y += (mouse.current.y - position.current.y) * 0.15;
      
      if(outlineRef.current){
        outlineRef.current.style.transform = `translate(${position.current.x - 20}px, ${position.current.y - 20}px)`;
      }
      if(dotRef.current){
        dotRef.current.style.transform = `translate(${mouse.current.x - 5}px, ${mouse.current.y - 5}px)`;
      }
      requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
  return (
    <>
      <div className="dark:bg-black relative">
        <Toaster  />
        <Navbar theme={theme} setTheme={setTheme} />
        <Hero />
        <TrustedBy />
        <Services />
        <OurWork />
        <Teams />
        <ContactUs/>
        <Footer theme={theme} />

{/* Custom cursor ring */}
        <div ref={outlineRef} className="fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer events none z-[9999 ]" style={{transition:'transform 0.1s ease-out'}}> </div>

        

      {/* custom cursor dot */}
      
      <div ref={dotRef} className="fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer events none z-[9999 ] "> </div>

      
      
      
      </div>
    </>
  );
}

export default App;
