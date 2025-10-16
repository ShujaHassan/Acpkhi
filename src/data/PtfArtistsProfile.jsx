// src/data/PtfArtistProfile.js
const ptfArtistsData = [
  {
    id: 1,
    name: "Salman Shahid",
    role: "Actor",
    category: "Theatre",
    image: "/src/assets/ptf-assets/artists_Salman_Shahid1.png",
    bio: "Versatile theatre actor known for his compelling performances in both classical and contemporary Pakistani theatre productions.",
    socialLinks: [
      { type: "instagram", url: "#" }
    ],
    additionalDetails: [
      { label: "Years Active", value: "1985-Present" },
      { label: "Notable Works", value: "Dastaan, Pawnay 14 August" }
    ]
  },
  {
    id: 2,
    name: "Uplift Physical Theatre",
    role: "Performance Group",
    category: "Physical Theatre",
    image: "/src/assets/ptf-assets/artist_uplift_theatre2.png",
    bio: "Innovative physical theatre group known for their visually stunning and emotionally powerful performances that blend movement, music and storytelling.",
    socialLinks: [
      { type: "instagram", url: "#" },
      { type: "website", url: "#" }
    ],
    additionalDetails: [
      { label: "Formed", value: "2010" },
      { label: "Style", value: "Contemporary Physical Theatre" }
    ]
  },
  // Add other artists in the same format
];

export default ptfArtistsData;