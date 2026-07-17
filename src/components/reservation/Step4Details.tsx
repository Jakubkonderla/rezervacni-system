"use client";

import { ReservationState } from "./Wizard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  state: ReservationState;
  updateState: (updates: Partial<ReservationState>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export function Step4Details({ state, updateState, nextStep, prevStep }: Props) {
  const { customerDetails } = state;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updateState({
      customerDetails: {
        ...customerDetails,
        [e.target.name]: e.target.value,
      },
    });
  };

  const isValid = customerDetails.name.length > 2 && customerDetails.email.includes("@") && customerDetails.phone.length >= 9;

  const handleComplete = () => {
    // Generate mock booking ref
    const ref = "RES-" + Math.random().toString(36).substr(2, 6).toUpperCase();
    
    // Save to localStorage for mock functionality
    const existing = JSON.parse(localStorage.getItem("mock_reservations") || "[]");
    const newReservation = {
      ...state,
      bookingRef: ref,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem("mock_reservations", JSON.stringify([...existing, newReservation]));

    updateState({ bookingRef: ref });
    nextStep();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8 relative inline-block">
        <h2 className="text-4xl font-bold tracking-tight text-foreground relative z-10">
          Vaše údaje
        </h2>
        <div className="absolute bottom-1 left-0 w-full h-3 bg-primary/30 -z-10 rounded-full" />
        <p className="text-lg text-muted-foreground mt-2">Vyplňte prosím kontaktní údaje pro dokončení rezervace.</p>
      </div>

      <div className="space-y-6 max-w-lg">
        <div className="space-y-2">
          <Label htmlFor="name">Jméno a příjmení *</Label>
          <Input
            id="name"
            name="name"
            placeholder="Jan Novák"
            value={customerDetails.name}
            onChange={handleChange}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jan.novak@example.com"
            value={customerDetails.email}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Telefonní číslo *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+420 777 123 456"
            value={customerDetails.phone}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Poznámka pro kadeřníka (volitelné)</Label>
          <textarea
            id="notes"
            name="notes"
            className="flex min-h-[100px] w-full rounded-xl border border-border bg-white px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Mám velmi husté vlasy, možná to zabere více času..."
            value={customerDetails.notes}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" size="lg" onClick={prevStep}>
          Zpět
        </Button>
        <Button
          size="lg"
          onClick={handleComplete}
          disabled={!isValid}
        >
          Dokončit rezervaci
        </Button>
      </div>
    </div>
  );
}
