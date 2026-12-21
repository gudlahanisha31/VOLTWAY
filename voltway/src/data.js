export const stations = [
  { id: 1, name: 'Voltway Central', address: '12 Marina Drive, Bengaluru', city: 'Bengaluru', distance: 2.4, speed: '150 kW', points: 8, available: 5, wait: 8, price: 18, rating: 4.8, status: 'Available', lat: 12.9716, lng: 77.5946, connector: 'CCS2' },
  { id: 2, name: 'EcoHub Residency', address: '45 Green Avenue, Indiranagar', city: 'Bengaluru', distance: 3.8, speed: '60 kW', points: 6, available: 2, wait: 18, price: 16.5, rating: 4.6, status: 'Limited Availability', lat: 12.9784, lng: 77.6408, connector: 'CCS2' },
  { id: 3, name: 'Nova Power Park', address: '88 Tech Corridor, HSR Layout', city: 'Bengaluru', distance: 5.1, speed: '120 kW', points: 10, available: 0, wait: 32, price: 20, rating: 4.7, status: 'Full', lat: 12.9121, lng: 77.6446, connector: 'CCS2' },
  { id: 4, name: 'BlueCharge Airport', address: 'Kempegowda Airport Road', city: 'Bengaluru', distance: 12.6, speed: '180 kW', points: 12, available: 7, wait: 5, price: 22, rating: 4.9, status: 'Available', lat: 13.1986, lng: 77.7066, connector: 'CCS2' },
]

export const notificationsSeed = [
  { id: 1, type: 'Booking successful', text: 'Your charging slot at Voltway Central is confirmed.', time: '8 min ago', unread: true, icon: 'calendar' },
  { id: 2, type: 'Low battery warning', text: 'Battery is below 20%. A nearby charging stop is suggested.', time: '42 min ago', unread: true, icon: 'battery' },
  { id: 3, type: 'Waiting-time changes', text: 'Estimated wait at EcoHub Residency changed to 18 min.', time: '2 hr ago', unread: false, icon: 'clock' },
  { id: 4, type: 'Charging completed', text: 'Your session at GreenGrid ORR added 31 kWh.', time: 'Yesterday', unread: false, icon: 'zap' },
]
