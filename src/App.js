import React from 'react'
import { BrowserRouter} from "react-router-dom";
import ScrollToTop from './helper/ScrollToTop';
import Header from './Components/Header';
import Footer from './Components/Footer';
// import HomePage from './Components/HomePage';
import RootRoutes from './RootRoutes';

function App() {

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className='grid-container'>
        <Header />
        <main>
          <RootRoutes/>
        </main>
        {/* <HomePage /> */}
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App