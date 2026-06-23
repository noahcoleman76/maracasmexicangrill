export const brand = {
  name: 'Maracas Mexican Grill',
  city: 'Santaquin',
  state: 'Utah',
  logo: '/photos/maracas-logo.png',
  headerLogo: '/photos/headerlogo.png',
  fallbackLogo:
    'https://cdn.prod.website-files.com/665bbe830fdb7c9f78d75d52/665bdae8e373264a3640f6fe_Maracas%20Logo%202.png',
  heroVideo:
    'https://s3.amazonaws.com/webflow-prod-assets/665bbe830fdb7c9f78d75d52/6802c751dc22e2b16b8068c1_AQPBXKS_ORXA-mR6SssTcKwlCEDC7GXRqSkD2VqfssBUG3V9JxEhsYWHysyFBZTZctATefT05dOrUyFvGuuDAhbP.mp4',
  heroPoster: '/photos/hero-poster.jpg',
  fallbackHero:
    'https://cdn.prod.website-files.com/665bbe830fdb7c9f78d75d52/665bbe840fdb7c9f78d75d9e_4.jpg',
};

export const contact = {
  address: '340 E Main St Santaquin, UT 84655',
  phone: '+1 (801) 754-3143',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=340%20E%20Main%20St%20Santaquin%20UT%2084655',
  hours: ['Mon-Thursday: 11am - 9pm', 'Fri-Sat: 11am-9:30pm', 'Closed Sunday'],
};

export const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/maracas_mexican_grill/',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/maracasmexicangrillutah',
  },
];

export const reviews = [
  {
    name: 'Misty',
    text: 'We were greeted and immediately seated. The chips and salsa were excellent. I had the fajitas and my friends had a burrito. Both were prepared to our liking. The staff did a great job checking on us and keeping our drinks filled. The building was handicapped accessible and the restrooms were clean. We will be back!',
  },
  {
    name: 'Ryan',
    text: "This was our first time here. My husband and I shared the molcejete. Delicious! There was so much food we couldn't finish it all. My daughter got the trio fajitas. So good also. The service was great too! Thank you for a great experience. We will be back.",
  },
  {
    name: 'JB',
    text: 'One of the best Mexican food restaurants in Utah County. The California burrito was huge and delicious. Definitely feeds two people. My wife ordered fajitas and love it as well. Their chips and salsa were great!',
  },
  {
    name: 'Steve',
    text: "Very good quality food at a reasonable price. Service has always been good. When they make a mistake, they quickly take care of it. Consistent, so you know what you're getting every time you go there.",
  },
  {
    name: 'Whitney',
    text: 'My wife and I have eaten here twice now. Stopped in on weekend nights both times. Place was packed but never waited more than five minutes. We both really enjoyed our food and the service was great too.',
  },
  {
    name: 'Wayne',
    text: 'Everything about this place is 10/10! Will continue to come back! The service is phenomenal. Food is exceptional. Margaritas are bomb.',
  },
  {
    name: 'Chesha',
    text: 'The food is very good. A little on the spicy side, but I really like eating there. The service has always been great. I highly recommend this place for lunch or dinner.',
  },
  {
    name: 'John',
    text: 'This place was fun and friendly. Their food was delicious. The service was great. The girl who helped us was always checking on us and making sure we had everything we needed.',
  },
  {
    name: 'Guest review',
    text: 'Super spontaneous reception by the staff, it really gave a warm and welcome feeling. Good service and delicious dishes, we could hardly choose. In short, we will definitely come back here more often!',
  },
];

export const googleReviewsConfig = {
  enabled: false,
  note: 'Google reviews require a Places API key and a small backend/proxy before this can safely pull live reviews in production.',
};
