"use client";

import { ReservationState } from "./Wizard";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { cs } from "date-fns/locale";
import { Clock, Calendar, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  state: ReservationState;
  resetWizard: () => void;
}

export function SummaryBar({ state, resetWizard }: Props) {
  const totalPrice = state.selectedServices.reduce((acc, curr) => acc + curr.price, 0);
  const totalDuration = state.selectedServices.reduce((acc, curr) => acc + curr.durationMinutes, 0);

  if (state.selectedServices.length === 0) {
    return (
      <div className="w-full flex justify-end">
        <Button variant="ghost" className="text-muted-foreground hover:text-red-500" onClick={resetWizard}>
          <X className="w-4 h-4 mr-2" /> Zrušit a odejít
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="w-full flex justify-end">
        <Button variant="ghost" className="text-muted-foreground hover:text-red-500 hover:bg-red-50" onClick={resetWizard}>
          <X className="w-4 h-4 mr-2" /> Zrušit rezervaci a odejít
        </Button>
      </div>
      <Card className="shadow-xl border-primary/10 overflow-hidden bg-white/80 backdrop-blur-md">
        <div className="bg-primary/10 px-6 py-4">
          <h3 className="font-semibold text-lg">Shrnutí rezervace</h3>
        </div>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-3">
            {state.selectedServices.map(s => (
              <div key={s.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{s.name}</span>
                <span className="font-medium">{s.price} Kč</span>
              </div>
            ))}
          </div>

          <div className="h-px bg-border" />

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-medium">Celkový čas: {totalDuration} min</span>
            </div>

            {state.selectedStylist && (
              <div className="flex items-center gap-3 text-sm animate-in fade-in">
                <User className="w-4 h-4 text-primary" />
                <span>
                  {state.selectedStylist === "anyone" ? "Kadeřník: Kdokoliv" : `Kadeřník: ${state.selectedStylist.name}`}
                </span>
              </div>
            )}

            {state.selectedDate && state.selectedTime && (
              <div className="flex items-center gap-3 text-sm animate-in fade-in">
                <Calendar className="w-4 h-4 text-primary" />
                <span>
                  {format(state.selectedDate, "d. MMMM", { locale: cs })} v {state.selectedTime}
                </span>
              </div>
            )}
          </div>

          <div className="h-px bg-border" />

          <div className="flex justify-between items-center text-lg">
            <span className="font-semibold text-muted-foreground">Celkem</span>
            <span className="font-bold text-primary flex items-center gap-1">
              {totalPrice} Kč
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
