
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
  
  { from: 'kerala backwaters', to: 'fort kochi', distance: '60 km', duration: 'Approx. 1.5 hours' },
  { from: 'kerala backwaters', to: 'munnar tea gardens', distance: '170 km', duration: 'Approx. 5 hours' },
  { from: 'kerala backwaters', to: 'thekkady', distance: '140 km', duration: 'Approx. 4 hours' },
  { from: 'kerala backwaters', to: 'marari beach', distance: '20 km', duration: 'Approx. 30 mins' },

  { from: 'munnar tea gardens', to: 'fort kochi', distance: '130 km', duration: 'Approx. 4 hours' },
  { from: 'munnar tea gardens', to: 'kerala backwaters', distance: '170 km', duration: 'Approx. 5 hours' },
  { from: 'munnar tea gardens', to: 'thekkady', distance: '90 km', duration: 'Approx. 3 hours' },
  { from: 'munnar tea gardens', to: 'marari beach', distance: '160 km', duration: 'Approx. 4.5 hours' },

  { from: 'thekkady', to: 'fort kochi', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'thekkady', to: 'kerala backwaters', distance: '140 km', duration: 'Approx. 4 hours' },
  { from: 'thekkady', to: 'munnar tea gardens', distance: '90 km', duration: 'Approx. 3 hours' },
  { from: 'thekkady', to: 'marari beach', distance: '150 km', duration: 'Approx. 4 hours' },
  
  { from: 'marari beach', to: 'fort kochi', distance: '45 km', duration: 'Approx. 1 hour' },
  { from: 'marari beach', to: 'kerala backwaters', distance: '20 km', duration: 'Approx. 30 mins' },
  { from: 'marari beach', to: 'munnar tea gardens', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'marari beach', to: 'thekkady', distance: '150 km', duration: 'Approx. 4 hours' },
];
