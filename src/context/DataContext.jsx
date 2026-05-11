import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

export const CAREGIVERS = [
  { id: 'cg1', name: 'Maria Thompson', title: 'Certified Home Health Aide', rating: 4.9, visits: 32, since: 'March 2025', tags: ['Personal Care', 'Meal Prep', 'Companion'], phone: '(773) 555-0201', availability: 'Mon–Fri', clients: 3 },
  { id: 'cg2', name: 'James Wilson', title: 'Transportation Specialist', rating: 4.8, visits: 45, since: 'January 2025', tags: ['Transportation'], phone: '(773) 555-0202', availability: 'Mon–Sat', clients: 5 },
  { id: 'cg3', name: 'Sarah Green', title: 'Companion Care Specialist', rating: 5.0, visits: 18, since: 'May 2025', tags: ['Companion Care', 'Meal Prep'], phone: '(773) 555-0203', availability: 'Tue–Sat', clients: 2 },
  { id: 'cg4', name: 'Dorothy Hayes', title: 'Post-Hospital Care Specialist', rating: 4.7, visits: 12, since: 'June 2025', tags: ['Post-Hospital', 'Personal Care'], phone: '(773) 555-0204', availability: 'Mon–Sun', clients: 1 },
];

function seedBookings(clientId, clientName) {
  return [
    { id: `${clientId}-1`, clientId, clientName, service: 'Personal Care', date: '2026-05-12', time: '9:00 AM', duration: '4 hours', notes: 'Morning routine, medication reminder', status: 'confirmed', caregiver: 'Maria Thompson', createdAt: '2026-05-01T10:00:00Z' },
    { id: `${clientId}-2`, clientId, clientName, service: 'Transportation', date: '2026-05-14', time: '10:30 AM', duration: '2 hours', notes: 'Dr. Chen appointment at Northwestern', status: 'confirmed', caregiver: 'James Wilson', createdAt: '2026-05-02T09:00:00Z' },
    { id: `${clientId}-3`, clientId, clientName, service: 'Personal Care', date: '2026-05-15', time: '9:00 AM', duration: '4 hours', notes: '', status: 'pending', caregiver: null, createdAt: '2026-05-03T11:00:00Z' },
    { id: `${clientId}-4`, clientId, clientName, service: 'Personal Care', date: '2026-05-09', time: '9:00 AM', duration: '4 hours', notes: '', status: 'completed', caregiver: 'Maria Thompson', createdAt: '2026-04-28T09:00:00Z' },
    { id: `${clientId}-5`, clientId, clientName, service: 'Transportation', date: '2026-05-07', time: '11:00 AM', duration: '3 hours', notes: 'Dr. Williams appointment', status: 'completed', caregiver: 'James Wilson', createdAt: '2026-04-27T09:00:00Z' },
  ];
}

export function DataProvider({ children }) {
  const { user } = useAuth();
  const [bookings, setBookings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rec_bookings')) || []; } catch { return []; }
  });

  useEffect(() => {
    if (user?.role === 'client') {
      const existing = bookings.filter(b => b.clientId === user.id);
      if (existing.length === 0) {
        const seeded = seedBookings(user.id, user.name);
        const updated = [...bookings, ...seeded];
        setBookings(updated);
        localStorage.setItem('rec_bookings', JSON.stringify(updated));
      }
    }
  }, [user?.id]);

  const save = (updated) => {
    setBookings(updated);
    localStorage.setItem('rec_bookings', JSON.stringify(updated));
  };

  const addBooking = (data) => {
    const booking = {
      id: 'bk-' + Date.now(),
      clientId: user.id,
      clientName: user.name,
      status: 'pending',
      caregiver: null,
      createdAt: new Date().toISOString(),
      ...data,
    };
    save([...bookings, booking]);
    return booking;
  };

  const updateBooking = (id, updates) => {
    save(bookings.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const myBookings = user ? bookings.filter(b => b.clientId === user.id) : [];

  return (
    <DataContext.Provider value={{
      bookings: myBookings,
      allBookings: bookings,
      addBooking,
      updateBooking,
      caregivers: CAREGIVERS,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
