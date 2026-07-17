"use client";

import { useState } from "react";
import { ReservationState } from "./Wizard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, CalendarPlus, Home } from "lucide-react";
import { format } from "date-fns";
import { cs } from "date-fns/locale";

interface Props {
  state: ReservationState;
  resetWizard: () => void;
  startWizard: () => void;
}

export function Step5Confirmation({ state, resetWizard, startWizard }: Props) {
  const [showCalendarToast, setShowCalendarToast] = useState(false);

  const totalPrice = state.selectedServices.reduce((acc, curr) => acc + curr.price, 0);
  const totalDuration = state.selectedServices.reduce((acc, curr) => acc + curr.durationMinutes, 0);

  const handleCalendarClick = () => {
    setShowCalendarToast(true);
    setTimeout(() => setShowCalendarToast(false), 3000);
  };

  return (
    <div className="flex flex-col items-center text-center space-y-8 animate-in zoom-in-95 duration-500 py-10">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
        <CheckCircle2 className="w-12 h-12" />
      </div>

      <div className="space-y-2">
        <h2 className="text-4xl font-light tracking-tight text-foreground">Rezervace potvrzena!</h2>
        <p className="text-xl text-muted-foreground">Těšíme se na vás, {state.customerDetails.name}.</p>
      </div>

      <Card className="w-full max-w-md bg-primary/5 border-primary/20 shadow-lg">
        <CardContent className="p-6 space-y-4">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Referenční číslo</p>
            <p className="text-2xl font-mono font-bold tracking-widest text-primary">{state.bookingRef}</p>
          </div>
          <div className="h-px bg-border my-4" />
          <div className="grid grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Termín</p>
              <p className="font-medium">
                {state.selectedDate ? format(state.selectedDate, "d. MMMM yyyy", { locale: cs }) : ""}
                <br />v {state.selectedTime}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Kadeřník</p>
              <p className="font-medium">
                {state.selectedStylist === "anyone" ? "Kdokoliv" : state.selectedStylist?.name}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Služby ({state.selectedServices.length})</p>
              <p className="font-medium">{totalDuration} min</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Cena</p>
              <p className="font-medium">{totalPrice} Kč</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col items-center gap-4 pt-4 w-full max-w-md">
        <div className="relative w-full">
          <Button 
            size="lg" 
            className="w-full gap-2 bg-foreground text-background hover:bg-foreground/90 h-14 text-lg"
            onClick={handleCalendarClick}
          >
            <CalendarPlus className="w-5 h-5" />
            Přidat do kalendáře
          </Button>
          {showCalendarToast && (
            <div className="absolute -bottom-10 left-0 right-0 text-sm text-amber-600 font-medium animate-in slide-in-from-top-2">
              Omlouváme se, stažení kalendáře není v demo verzi dostupné.
            </div>
          )}
        </div>
        
        <div className="flex gap-4 w-full mt-6">
          <Button variant="outline" size="lg" className="w-full" onClick={resetWizard}>
            <Home className="w-5 h-5 mr-2" />
            Domů
          </Button>
          <Button variant="secondary" size="lg" className="w-full" onClick={startWizard}>
            Nová rezervace
          </Button>
        </div>
      </div>
    </div>
  );
}
