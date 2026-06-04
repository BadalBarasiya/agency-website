import { useEffect } from "react";
import assets from "../assets/assets";

const ThemeToggleButton = ({ theme, setTheme }) => {


    useEffect(() => {
        const preferredDarkMode=window.matchMedia('(prefers-color-scheme: dark)').matches;
        const storedTheme = localStorage.getItem('theme');
setTheme(storedTheme || (preferredDarkMode ? 'dark' : 'light'));
        if (storedTheme) {
            setTheme(storedTheme);
        } else if (preferredDarkMode) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }, [setTheme]);
        
    useEffect(() => {
       

        if(theme==="dark"){
            document.documentElement.classList.add('dark');
        }
        else{
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
 
    }, [theme]);

  return (
    
    <>
    <button>
    {theme === 'dark' ? (

        <img onClick ={()=>setTheme('light')}src={assets.sun_icon} alt="Light Mode" className='size-8.5 p-1.5 border border-gray-500 rounded-full' />
    ) : (
        <img  onClick ={()=>setTheme('dark')}src={assets.moon_icon} alt="Dark Mode" className='size-8.5 p-1.5 border border-gray-500 rounded-full' />
    
          )}

    </button>
    </>
  );
};

export default ThemeToggleButton; 