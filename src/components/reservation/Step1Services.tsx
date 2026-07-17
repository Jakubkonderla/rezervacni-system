"use client";

import { services, Service } from "@/lib/data";
import { ReservationState } from "./Wizard";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Clock, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  state: ReservationState;
  updateState: (updates: Partial<ReservationState>) => void;
  nextStep: () => void;
}

export function Step1Services({ state, updateState, nextStep }: Props) {
  const toggleService = (service: Service) => {
    const isSelected = state.selectedServices.find((s) => s.id === service.id);
    let newServices;
    if (isSelected) {
      newServices = state.selectedServices.filter((s) => s.id !== service.id);
    } else {
      newServices = [...state.selectedServices, service];
    }
    updateState({ selectedServices: newServices });
  };

  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 relative inline-block">
        <h2 className="text-4xl font-bold tracking-tight text-foreground relative z-10">
          Výběr služeb
        </h2>
        <div className="absolute bottom-1 left-0 w-full h-3 bg-primary/30 -z-10 rounded-full" />
        <p className="text-lg text-muted-foreground mt-2">Vyberte si jednu nebo více služeb, které chcete podstoupit.</p>
      </div>

      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category} className="space-y-4">
            <h3 className="text-xl font-medium flex items-center gap-2 text-primary">
              <Scissors className="w-5 h-5" />
              {category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services
                .filter((s) => s.category === category)
                .map((service) => {
                  const isSelected = state.selectedServices.some((s) => s.id === service.id);
                  return (
                    <Card
                      key={service.id}
                      className={cn(
                        "cursor-pointer transition-all duration-300 hover:shadow-md border-2",
                        isSelected ? "border-primary bg-primary/5" : "border-transparent hover:border-primary/20"
                      )}
                      onClick={() => toggleService(service)}
                    >
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="font-semibold text-foreground">{service.name}</p>
                          <div className="flex items-center text-sm text-muted-foreground gap-4">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {service.durationMinutes} min
                            </span>
                            <span className="font-medium text-foreground">{service.price} Kč</span>
                          </div>
                        </div>
                        <div
                          className={cn(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                            isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"
                          )}
                        >
                          {isSelected && <Check className="w-4 h-4" />}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <Button
          size="lg"
          onClick={nextStep}
          disabled={state.selectedServices.length === 0}
          className="w-full sm:w-auto"
        >
          Pokračovat k výběru kadeřníka
        </Button>
      </div>
    </div>
  );
}
