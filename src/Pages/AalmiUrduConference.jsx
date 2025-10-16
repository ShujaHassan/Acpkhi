import React from "react";
import { Route, Routes } from "react-router-dom";

import AucNavbar from "../components/aucSubComponents/aucNavbar";
import AucHero from "../components/aucSubComponents/aucHero";
import AucAbout from "../components/aucSubComponents/aucAbout";
import AucPromoVideo from "../components/aucSubComponents/aucPromoVideo";
import AucDelegates from "../components/aucSubComponents/aucCard";
import AucHighlightedSessions from "../components/aucSubComponents/aucHighlitedSessions";
import AucNewsletter from "../components/aucSubComponents/aucNewsletter";
// import AucSponsors from "../components/aucSubComponents/aucSponsors";
import AucFooter from "../components/aucSubComponents/aucFooter";

// AUC Sub Pages
import AucAboutPage from "./AucSubPages/aucAboutPage";
import AucDelegatePage from "./AucSubPages/aucDelegatePage";

// AUC Sub Pages for Chapters 17
import AucGallery from "./AucSubPages/chapters/17/aucGallery";
import AucViewAllSessions from "./AucSubPages/chapters/17/aucViewAllSessions";

// AUC Sub Pages for Chapters 16
import AucViewAllSessionsSixteen from "./AucSubPages/chapters/16/aucSixteenViewAllSessions";


import AucContactPage from './AucSubPages/aucContactPage';

function AalmiUrduConference() {
  return (
    <>
      <AucNavbar />
      <Routes>
        <Route path="/" element={
          <>
            <AucHero />
            <AucAbout />
            <AucPromoVideo />
            <AucHighlightedSessions />
            <AucDelegates />
            <AucNewsletter />
            {/* <AucSponsors /> */}
          </>
        } />

        <Route path="about" element={<AucAboutPage />} />
        <Route path="delegate" element={<AucDelegatePage />} />

        <Route path="gallery" element={<AucGallery />} />
        <Route path="viewAllSessions" element={<AucViewAllSessions />} />

        <Route path="viewAllSessionsSixteen" element={<AucViewAllSessionsSixteen />} />

        <Route path="contactUs" element={<AucContactPage />} />

      </Routes>
      <AucFooter />
    </>
  );
}

export default AalmiUrduConference;