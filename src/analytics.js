// src/analytics.js
import ReactGA from "react-ga4";

export const initGA = () => {
  ReactGA.initialize("G-ZH12WE7L2W"); // replace with your ID
};

export const logPageView = (url) => {
  ReactGA.send({ hitType: "pageview", page: url });
};

