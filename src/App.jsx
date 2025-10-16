import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { initGA, logPageView } from "./analytics";
import './styles.css';

// Website Components
import AlumniRedirect from './components/AlumniRedirect';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Mainpagevideo from './components/Mainpagevideo';
import StayUpdated from './components/StayUpdated';
import CommunityFeedback from './components/CommunityFeedback';
import WhatWeDo from './components/WhatWeDo';
import Initiative from './components/Initiative';
import Education from './components/Education';
import OurSponsors from './components/Sponsors';
import Whatweoffer from './components/Whatweoffer';
import Alloffers from './components/Alloffers';
import PresidentsMessage from './components/PresidentsMessage';
import SadaeeWatan from './components/sadaeeWatan';

// Website Pages
import ContactUs from './Pages/ContactUs';
import QRCodeRedirect from './Pages/Qrcode';
import UserRegister from './userportal/Register';
import UserLogin from './userportal/Login';
import EventsPortal from './userportal/Events';
import UserProfile from './userportal/Profile';
import SovapaPage from './Pages/SovapaPage';
import VenuesPage from './Pages/Venue';
import AboutUs from './Pages/AboutUs';
import GoverningBody from './Pages/GoverningBody';
import Initiatives from './Pages/AcpSubPages/Initiative';
import TeamMembers from './Pages/TeamMember';
import MembersVerification from './Pages/MembersVerification';
import Career from './Pages/Careers';
import Tenders from './Pages/Tenders';
import MediaKit from './Pages/MediaKit';
import Registration from './Pages/RegistrationForm';
import Admission from './Pages/AdmissionsForm';
import VerifyOtp from './Pages/VerifyOtp';
import ResendOtp from './Pages/ResendOtp';
import UpcomingEventsPage from './Pages/AcpSubPages/UpcomingEventsPage';
import SovapaCoursePage from './Pages/AcpSubPages/SovapaCoursePage';
import VenueSubPage from './Pages/AcpSubPages/VenuesPage';
import WorldCultureFestival from './Pages/WorldCulturalFestival';
import PakistanLiteratureFestival from './Pages/PakistanLiteratureFestival';
import AalmiUrduConference from './Pages/AalmiUrduConference';
import PakistanYouthFestival from './Pages/PakistanYouthFestival';
import WomenConference from './Pages/WomenConference';
import PakistanTheatreFestival from './Pages/PakistanTheatreFestival';
import ArtsAlumniFestival from './Pages/ArtsAlumniFestival';
import SadaaeWatanMain from "./Pages/SadaaeWatanMain";
import NewsBlog from './Pages/NewsBlog';
import Email from './Pages/Email';
import DelegatesPage from './Pages/DelegatesPage';
import RegistrationForm from './Pages/RegistrationForm';

// Dashboard Imports
import LoginForm from "./dashboard/component/LoginForm";
import RegisterForm from "./dashboard/component/RegisterForm";
import ForgotPasswordForm from "./dashboard/component/ForgotPasswordForm";
import DashboardLayout from "./dashboard/component/DashboardLayout";
import DashboardHome from "./dashboard/pages/DashboardHome";
import ProtectedRoute from "./dashboard/component/ProtectedRoute";

// Dashboard Pages
import AddUser from "./dashboard/pages/user/AddUser";
import EditUser from "./dashboard/pages/user/EditUser";
import ViewUser from "./dashboard/pages/user/ViewUser";
import SessionView from "./dashboard/pages/sessions/SessionView";
import SessionAdd from "./dashboard/pages/sessions/SessionAdd";
import SessionEdit from "./dashboard/pages/sessions/SessionEdit";
import SpeakerAdd from "./dashboard/pages/speakers/SpeakerAdd";
import SpeakerEdit from "./dashboard/pages/speakers/SpeakerEdit";
import SpeakerView from "./dashboard/pages/speakers/SpeakerView";
import SessionDataAdd from "./dashboard/pages/sessionData/SessionDataAdd";
import SessionDataView from "./dashboard/pages/sessionData/SessionDataView";
import SessionDataEdit from "./dashboard/pages/sessionData/SessionDataEdit";
import AddBanner from "./dashboard/pages/home/banner/AddBanner";
import EditBanner from "./dashboard/pages/home/banner/EditBanner";
import ViewBanner from "./dashboard/pages/home/banner/ViewBanner";
import AboutAdd from "./dashboard/pages/home/about/AboutAdd";
import AboutEdit from "./dashboard/pages/home/about/AboutEdit";
import AboutView from "./dashboard/pages/home/about/AboutView";
import VideoAdd from "./dashboard/pages/home/video/AddVideo";
import VideoEdit from "./dashboard/pages/home/video/EditVideo";
import VideoView from "./dashboard/pages/home/video/ViewVideo";
import AddPresidentMessage from "./dashboard/pages/home/PresidentMessage/AddPresidentMessage";
import EditPresidentMessage from "./dashboard/pages/home/PresidentMessage/EditPresidentMessage";
import ViewPresidentMessage from "./dashboard/pages/home/PresidentMessage/ViewPresidentMessage";
import AddInitiatives from "./dashboard/pages/home/Initiatives/AddInitiatives";
import EditInitiatives from "./dashboard/pages/home/Initiatives/EditInitiatives";
import ViewInitiatives from "./dashboard/pages/home/Initiatives/ViewInitiatives";
import SovapaAdd from "./dashboard/pages/home/sovapa/SovapaAdd";
import SovapaEdit from "./dashboard/pages/home/sovapa/SovapaEdit";
import SovapaView from "./dashboard/pages/home/sovapa/SovapaView";
import FeedbackAdd from "./dashboard/pages/home/Feedback/FeedbackAdd";
import FeedbackEdit from "./dashboard/pages/home/Feedback/FeedbackEdit";
import FeedbackView from "./dashboard/pages/home/Feedback/FeedbackView";
import FacilitiesAdd from "./dashboard/pages/home/Facilities/FacilitiesAdd";
import FacilitiesEdit from "./dashboard/pages/home/Facilities/FacilitiesEdit";
import FacilitiesView from "./dashboard/pages/home/Facilities/FacilitiesView";
import SponsorsAdd from "./dashboard/pages/home/sponsors/AddSponsor";
import SponsorsEdit from "./dashboard/pages/home/sponsors/EditSponsor";
import SponsorsView from "./dashboard/pages/home/sponsors/ViewSponsors";

// 🔁 Google Analytics page tracker
const GAListener = () => {
  const location = useLocation();

  useEffect(() => {
    initGA();
  }, []);

  useEffect(() => {
    logPageView(location.pathname + location.search);
  }, [location]);

  return null;
};

const App = () => {
  useEffect(() => {
    fetch('/version.json')
      .then(res => res.json())
      .then(meta => {
        const localVersion = localStorage.getItem('version');
        if (localVersion && localVersion !== meta.version) {
          localStorage.setItem('version', meta.version);
          window.location.reload();
        } else {
          localStorage.setItem('version', meta.version);
        }
      });
  }, []);

  return (
    <>
      <GAListener />
      <Routes>
        {/* Website Routes */}
        <Route element={<Layout />}>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <SadaeeWatan />
              <Mainpagevideo />
              <PresidentsMessage />
              <WhatWeDo />
              <Initiative />
              <Education />
              <CommunityFeedback />
              <Whatweoffer />
              <Alloffers />
              <StayUpdated />
              <OurSponsors />
            </>
          } />
          <Route path="/initiatives" element={<Initiatives />} />
          <Route path="/events" element={<UpcomingEventsPage />} />
          <Route path="/sovapa/:department" element={<SovapaCoursePage />} />
          <Route path="/facilities/:venueId" element={<VenueSubPage />} />
          <Route path="/verifyOtp" element={<VerifyOtp />} />
          <Route path="/resend-otp" element={<ResendOtp />} />
          <Route path="/sovapa" element={<SovapaPage />} />
          <Route path="/facilities" element={<VenuesPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/governingBody" element={<GoverningBody />} />
          <Route path="/teamMembers" element={<TeamMembers />} />
          <Route path="/membersVerification" element={<MembersVerification />} />
          <Route path="/career" element={<Career />} />
          <Route path="/tenders" element={<Tenders />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/mediaKit" element={<MediaKit />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/admissions" element={<Admission />} />
          <Route path="/NewsBlog" element={<NewsBlog />} />
          <Route path="/DelegatesPage" element={<DelegatesPage />} />
          <Route path="/qrcode" element={<QRCodeRedirect />} />
          <Route path="/userportal" element={<Navigate to="/userportal/login" replace />} />
          <Route path="/userportal/register" element={<UserRegister />} />
          <Route path="/userportal/login" element={<UserLogin />} />
          <Route path="/userportal/events" element={<EventsPortal />} />
          <Route path="/userportal/profile" element={<UserProfile />} />
          <Route path="/RegistrationForm" element={<RegistrationForm />} />
        </Route>

        {/* Festival Pages */}
        <Route path="/festival/wcf/*" element={<WorldCultureFestival />} />
        <Route path="/wcf" element={<Navigate to="/festival/wcf" />} />
        <Route path="/festival/plf/*" element={<PakistanLiteratureFestival />} />
        <Route path="/plf" element={<Navigate to="/festival/plf" />} />
        <Route path="/festival/auc/*" element={<AalmiUrduConference />} />
        <Route path="/auc" element={<Navigate to="/festival/auc" />} />
        <Route path="/festival/pyf/*" element={<PakistanYouthFestival />} />
        <Route path="/festival/wc/*" element={<WomenConference />} />
        <Route path="/festival/ptf/*" element={<PakistanTheatreFestival />} />
        <Route path="/festival/aaf/*" element={<ArtsAlumniFestival />} />
        <Route path="/alumni" element={<Navigate to="/festival/aaf" />} />
        <Route path="/alumni.php" element={<AlumniRedirect />} />
        <Route path="/email" element={<Email />} />
        <Route path="/festival/sadaaeWatan/*" element={<SadaaeWatanMain />} />
        <Route path="/sadaaeWatan" element={<Navigate to="/festival/sadaaeWatan" />} />

        {/* Dashboard Auth Routes */}
        <Route path="/dashboard/login" element={<LoginForm />} />
        <Route path="/dashboard/register" element={<RegisterForm />} />
        <Route path="/dashboard/forgot-password" element={<ForgotPasswordForm />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/dashboard/user/add" element={<AddUser />} />
          <Route path="/dashboard/user/edit/:id" element={<EditUser />} />
          <Route path="/dashboard/user/view" element={<ViewUser />} />
          <Route path="/dashboard/sessions/view" element={<SessionView />} />
          <Route path="/dashboard/sessions/add" element={<SessionAdd />} />
          <Route path="/dashboard/sessions/edit/:id" element={<SessionEdit />} />
          <Route path="/dashboard/speakers/add" element={<SpeakerAdd />} />
          <Route path="/dashboard/speakers/edit/:id" element={<SpeakerEdit />} />
          <Route path="/dashboard/speakers/view" element={<SpeakerView />} />
          <Route path="/dashboard/session-data/add" element={<SessionDataAdd />} />
          <Route path="/dashboard/session-data/view" element={<SessionDataView />} />
          <Route path="/dashboard/session-data/edit/:id" element={<SessionDataEdit />} />
          <Route path="/dashboard/home/banner/add" element={<AddBanner />} />
          <Route path="/dashboard/home/banner/view" element={<ViewBanner />} />
          <Route path="/dashboard/home/banner/edit/:id" element={<EditBanner />} />
          <Route path="/dashboard/home/about/add" element={<AboutAdd />} />
          <Route path="/dashboard/home/about/view" element={<AboutView />} />
          <Route path="/dashboard/home/about/edit/:id" element={<AboutEdit />} />
          <Route path="/dashboard/home/video/add" element={<VideoAdd />} />
          <Route path="/dashboard/home/video/view" element={<VideoView />} />
          <Route path="/dashboard/home/video/edit/:id" element={<VideoEdit />} />
          <Route path="/dashboard/home/PresidentMessage/add" element={<AddPresidentMessage />} />
          <Route path="/dashboard/home/PresidentMessage/view" element={<ViewPresidentMessage />} />
          <Route path="/dashboard/home/PresidentMessage/edit/:id" element={<EditPresidentMessage />} />
          <Route path="/dashboard/home/Initiatives/add" element={<AddInitiatives />} />
          <Route path="/dashboard/home/Initiatives/view" element={<ViewInitiatives />} />
          <Route path="/dashboard/home/Initiatives/edit/:id" element={<EditInitiatives />} />
          <Route path="/dashboard/home/sovapa/add" element={<SovapaAdd />} />
          <Route path="/dashboard/home/sovapa/view" element={<SovapaView />} />
          <Route path="/dashboard/home/sovapa/edit/:id" element={<SovapaEdit />} />
          <Route path="/dashboard/home/Feedback/add" element={<FeedbackAdd />} />
          <Route path="/dashboard/home/Feedback/view" element={<FeedbackView />} />
          <Route path="/dashboard/home/Feedback/edit/:id" element={<FeedbackEdit />} />
          <Route path="/dashboard/home/Facilities/add" element={<FacilitiesAdd />} />
          <Route path="/dashboard/home/Facilities/view" element={<FacilitiesView />} />
          <Route path="/dashboard/home/Facilities/edit/:id" element={<FacilitiesEdit />} />
          <Route path="/dashboard/home/sponsors/add" element={<SponsorsAdd />} />
          <Route path="/dashboard/home/sponsors/view" element={<SponsorsView />} />
          <Route path="/dashboard/home/sponsors/edit/:id" element={<SponsorsEdit />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
