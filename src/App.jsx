

import './App.css'
import Contact from './assets/pages/Contact'
import Designings from './assets/pages/Designings'
import Footer from './assets/pages/Footer'
import Herosection from './assets/pages/Herosection'
import Navbar from './assets/pages/Navbar'


import Services from './assets/pages/Services'
import Testimonials from './assets/pages/Testimonials'
import OurTeam from './OurTeam'


function App() {


  return (
    <>
      <Navbar />
      <div id='home'>
        <Herosection />
      </div>
      < div id='services'>
        <Services />
      </div>
      <OurTeam />
      <div id='contact'>
        <Contact />
      </div>
      <Designings/>


      < div id='testimonials'>

        <Testimonials />
      </div>
      <Footer />


    </>
  )
}

export default App
