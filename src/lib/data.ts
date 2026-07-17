export type ServiceCategory = "Střih" | "Barvení" | "Styling";

export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  category: ServiceCategory;
}

export interface Stylist {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
}

export const services: Service[] = [
  // Střih
  { id: "s1", name: "Pánský střih & styling", durationMinutes: 45, price: 650, category: "Střih" },
  { id: "s2", name: "Dámský střih & foukaná", durationMinutes: 60, price: 1200, category: "Střih" },
  { id: "s3", name: "Zastřižení konečků", durationMinutes: 30, price: 450, category: "Střih" },
  
  // Barvení
  { id: "b1", name: "Barvení odrostů", durationMinutes: 90, price: 1500, category: "Barvení" },
  { id: "b2", name: "Kompletní barvení", durationMinutes: 120, price: 2200, category: "Barvení" },
  { id: "b3", name: "Melír / Balayage", durationMinutes: 180, price: 3500, category: "Barvení" },

  // Styling
  { id: "st1", name: "Společenský účes", durationMinutes: 60, price: 1000, category: "Styling" },
  { id: "st2", name: "Foukaná na žehličku", durationMinutes: 45, price: 600, category: "Styling" },
  { id: "st3", name: "Hloubková regenerace", durationMinutes: 30, price: 800, category: "Styling" }
];

export const stylists: Stylist[] = [
  { id: "st_1", name: "Monika", specialty: "Specialistka na barvení", avatarUrl: "https://i.pravatar.cc/150?u=monika" },
  { id: "st_2", name: "Petr", specialty: "Pánský master", avatarUrl: "https://i.pravatar.cc/150?u=petr" },
  { id: "st_3", name: "Klára", specialty: "Mistr na dlouhé vlasy", avatarUrl: "https://i.pravatar.cc/150?u=klara" }
];

// Helper to generate available time slots for a day
export function generateTimeSlots() {
  const slots = [];
  const startHour = 9; // 09:00
  const endHour = 18; // 18:00
  for (let i = startHour; i < endHour; i++) {
    slots.push(`${i.toString().padStart(2, '0')}:00`);
    slots.push(`${i.toString().padStart(2, '0')}:30`);
  }
  return slots;
}
