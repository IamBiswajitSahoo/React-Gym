import { useEffect, useState } from 'react';
import Navbar from '@/scenes/navbar';
import Home from '@/scenes/home';
import { PageType } from './shared/types';

function App() {

  const [isTopOfPage, setIsTopOfPage] = useState<boolean>(false);
  const [selectedPage, setSelectedPage] = useState<PageType>(PageType.Home);

  useEffect(() => {

    // Create a handler for scroll Y position
    const scrollHandler = () => {

      // If we are at top of the page, set the boolean to true and the selectedPage as Home
      if (window.scrollY <= 0)
      {
        setIsTopOfPage(true);
        setSelectedPage(PageType.Home);
      }
      else
      {
        setIsTopOfPage(false);
      }
    }

    // Subscribe to the window scroll event
    window.addEventListener("scroll", scrollHandler);

    // On cleanup, remove the event listener
    return () => window.removeEventListener("scroll", scrollHandler);

  }, []);

  return (
    <div className=" app bg-orange-100">
      <Navbar isTopOfPage={isTopOfPage} selectedPage={selectedPage} setSelectedPage={setSelectedPage}/>
      <Home id={"home"} setSelectedPage={setSelectedPage}/>
    </div>
  )
}

export default App
