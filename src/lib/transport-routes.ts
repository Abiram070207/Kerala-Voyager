export type RouteInfo = {
  from: string;
  to: string;
  distance: string;
  duration: string;
};

export const transportRoutes: RouteInfo[] = [
  { from: 'Fort Kochi', to: 'Kerala Backwaters', distance: '60 km', duration: 'Approx. 1.5 hours' },
  { from: 'Fort Kochi', to: 'Munnar Tea Gardens', distance: '130 km', duration: 'Approx. 4 hours' },
  { from: 'Fort Kochi', to: 'Thekkady', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'Fort Kochi', to: 'Marari Beach', distance: '45 km', duration: 'Approx. 1 hour' },
  
  { from: 'Kerala Backwaters', to: 'Fort Kochi', distance: '60 km', duration: 'Approx. 1.5 hours' },
  { from: 'Kerala Backwaters', to: 'Munnar Tea Gardens', distance: '170 km', duration: 'Approx. 5 hours' },
  { from: 'Kerala Backwaters', to: 'Thekkady', distance: '140 km', duration: 'Approx. 4 hours' },
  { from: 'Kerala Backwaters', to: 'Marari Beach', distance: '20 km', duration: 'Approx. 30 mins' },

  { from: 'Munnar Tea Gardens', to: 'Fort Kochi', distance: '130 km', duration: 'Approx. 4 hours' },
  { from: 'Munnar Tea Gardens', to: 'Kerala Backwaters', distance: '170 km', duration: 'Approx. 5 hours' },
  { from: 'Munnar Tea Gardens', to: 'Thekkady', distance: '90 km', duration: 'Approx. 3 hours' },
  { from: 'Munnar Tea Gardens', to: 'Marari Beach', distance: '160 km', duration: 'Approx. 4.5 hours' },

  { from: 'Thekkady', to: 'Fort Kochi', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'Thekkady', to: 'Kerala Backwaters', distance: '140 km', duration: 'Approx. 4 hours' },
  { from: 'Thekkady', to: 'Munnar Tea Gardens', distance: '90 km', duration: 'Approx. 3 hours' },
  { from: 'Thekkady', to: 'Marari Beach', distance: '150 km', duration: 'Approx. 4 hours' },
  
  { from: 'Marari Beach', to: 'Fort Kochi', distance: '45 km', duration: 'Approx. 1 hour' },
  { from: 'Marari Beach', to: 'Kerala Backwaters', distance: '20 km', duration: 'Approx. 30 mins' },
  { from: 'Marari Beach', to: 'Munnar Tea Gardens', distance: '160 km', duration: 'Approx. 4.5 hours' },
  { from: 'Marari Beach', to: 'Thekkady', distance: '150 km', duration: 'Approx. 4 hours' },
];
