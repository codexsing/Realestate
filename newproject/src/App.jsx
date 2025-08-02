import React from 'react'
import Header from './components/Header'
import Hero from './Sections/Hero'
import About from './Sections/About'
import Services from './Sections/Services'
import Contact from './Sections/Contact'
import Clients from './Sections/Clients'
import PopularAreas from './Sections/PopularAreas'
import Properties from './Sections/Properties'
import Footer from './components/Footer'
import { DarkModeProvider } from './components/DarkModeContext'
const App = () => {
  return (
   
<DarkModeProvider>
<Header />
<Hero />
<About />
<PopularAreas />
<Properties />
<Services />
<Clients />
<Contact />
<Footer />
</DarkModeProvider>
   
  )
}

export default App
