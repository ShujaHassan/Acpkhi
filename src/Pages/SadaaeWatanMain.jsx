import React from 'react'
import { Route, Routes } from 'react-router-dom'

import SewNavbar from '../components/sadaaeWatanComponents/swNavbar'
import SewHero from '../components/sadaaeWatanComponents/swHero'
import SewAbout from '../components/sadaaeWatanComponents/swAbout'
import SwNote from '../components/sadaaeWatanComponents/swNote'
import SewNewsletter from '../components/sadaaeWatanComponents/swNewsletter'
import SewFooter from '../components/sadaaeWatanComponents/swFooter'

// Pages
import SeWAboutPage from '../Pages/SwSubPages/swAboutPage'
import SeWContactPage from '../Pages/SwSubPages/swContactUsPage'


function SadaaeWatanMain() {
  return (
    <>
      <SewNavbar />
      <Routes>
        <Route path="/" element={
          <>
            <SewHero />
            <SewAbout />
            <SwNote />
            <SewNewsletter />
          </>
        } />
        <Route path="about" element={<SeWAboutPage />} />
        <Route path="contactUs" element={<SeWContactPage />} />
      </Routes>
      <SewFooter />

    </>
  )
}

export default SadaaeWatanMain



