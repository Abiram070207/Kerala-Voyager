
export type RouteInfo = {
  from: string;
  to: string;
  distance: string;
  duration: string;
};

export const transportRoutes: RouteInfo[] = [
  { from: 'fort kochi', to: 'kerala backwaters', distance: '60 km', duration: 'Approx. 1.5 hours' },
  { from: 'fort kochi', to: 'munnar tea gardens', distance: '130 km', duration: 'Approx. 4 hours' },
  { from: 'fort kochi', to: 'thekkady', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'fort kochi', to: 'marari beach', distance: '45 km', duration: 'Approx. 1 hour' },
  { from: 'fort kochi', to: 'athirapally falls', distance: '70 km', duration: 'Approx. 2 hours' },
  { from: 'fort kochi', to: 'varkala cliff', distance: '170 km', duration: 'Approx. 4 hours' },
  
  { from: 'kerala backwaters', to: 'fort kochi', distance: '60 km', duration: 'Approx. 1.5 hours' },
  { from: 'kerala backwaters', to: 'munnar tea gardens', distance: '170 km', duration: 'Approx. 5 hours' },
  { from: 'kerala backwaters', to: 'thekkady', distance: '140 km', duration: 'Approx. 4 hours' },
  { from: 'kerala backwaters', to: 'marari beach', distance: '20 km', duration: 'Approx. 30 mins' },
  { from: 'kerala backwaters', to: 'kuttanad', distance: '10 km', duration: 'Approx. 20 mins' },
  { from: 'kerala backwaters', to: 'varkala cliff', distance: '120 km', duration: 'Approx. 3 hours' },

  { from: 'munnar tea gardens', to: 'fort kochi', distance: '130 km', duration: 'Approx. 4 hours' },
  { from: 'munnar tea gardens', to: 'kerala backwaters', distance: '170 km', duration: 'Approx. 5 hours' },
  { from: 'munnar tea gardens', to: 'thekkady', distance: '90 km', duration: 'Approx. 3 hours' },
  { from: 'munnar tea gardens', to: 'marari beach', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'munnar tea gardens', to: 'idukki dam', distance: '55 km', duration: 'Approx. 2 hours' },
  { from: 'munnar tea gardens', to: 'vagamon', distance: '100 km', duration: 'Approx. 3 hours' },

  { from: 'thekkady', to: 'fort kochi', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'thekkady', to: 'kerala backwaters', distance: '140 km', duration: 'Approx. 4 hours' },
  { from: 'thekkady', to: 'munnar tea gardens', distance: '90 km', duration: 'Approx. 3 hours' },
  { from: 'thekkady', to: 'marari beach', distance: '150 km', duration: 'Approx. 4 hours' },
  { from: 'thekkady', to: 'vagamon', distance: '45 km', duration: 'Approx. 1.5 hours' },

  { from: 'marari beach', to: 'fort kochi', distance: '45 km', duration: 'Approx. 1 hour' },
  { from: 'marari beach', to: 'kerala backwaters', distance: '20 km', duration: 'Approx. 30 mins' },
  { from: 'marari beach', to: 'munnar tea gardens', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'marari beach', to: 'thekkady', distance: '150 km', duration: 'Approx. 4 hours' },

  { from: 'wayanad', to: 'edakkal caves', distance: '25 km', duration: 'Approx. 1 hour' },
  { from: 'wayanad', to: 'bekal fort', distance: '170 km', duration: 'Approx. 4.5 hours' },
  { from: 'wayanad', to: 'kappad beach', distance: '90 km', duration: 'Approx. 2.5 hours' },
  
  { from: 'trivandrum', to: 'kovalam beach', distance: '15 km', duration: 'Approx. 30 mins' },
  { from: 'trivandrum', to: 'varkala cliff', distance: '50 km', duration: 'Approx. 1.5 hours' },
  { from: 'trivandrum', to: 'ponmudi', distance: '55 km', duration: 'Approx. 2 hours' },
  { from: 'trivandrum', to: 'jatayu earth center', distance: '50 km', duration: 'Approx. 1.5 hours' },
  { from: 'trivandrum', to: 'padmanabhaswamy temple', distance: '1 km', duration: 'Approx. 5 mins' },

  { from: 'thrissur', to: 'athirapally falls', distance: '60 km', duration: 'Approx. 1.5 hours' },
  { from: 'thrissur', to: 'guruvayur temple', distance: '30 km', duration: 'Approx. 1 hour' },
  { from: 'thrissur', to: 'silent valley national park', distance: '100 km', duration: 'Approx. 3 hours' },

  // Adding more connections
  { from: 'kochi', to: 'wayanad', distance: '280 km', duration: 'Approx. 7 hours' },
  { from: 'kochi', to: 'trivandrum', distance: '200 km', duration: 'Approx. 5 hours' },
  { from: 'munnar', to: 'vagamon', distance: '100 km', duration: 'Approx. 3 hours' },
];
