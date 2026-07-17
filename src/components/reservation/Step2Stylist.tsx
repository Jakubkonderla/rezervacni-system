"use client";

import { stylists, Stylist } from "@/lib/data";
import { ReservationState } from "./Wizard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Users } from "lucide-react";

interface Props {
  state: ReservationState;
  updateState: (updates: Partial<ReservationState>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export function Step2Stylist({ state, updateState, nextStep, prevStep }: Props) {
  const selectStylist = (stylist: Stylist | "anyone") => {
    updateState({ selectedStylist: stylist, selectedDate: null, selectedTime: null });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8 relative inline-block">
        <h2 className="text-4xl font-bold tracking-tight text-foreground relative z-10">
          Kdo se o vás postará?
        </h2>
        <div className="absolute bottom-1 left-0 w-full h-3 bg-primary/30 -z-10 rounded-full" />
        <p className="text-lg text-muted-foreground mt-2">Vyberte si svého oblíbeného kadeřníka, nebo zvolte kohokoliv.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          className={cn(
            "cursor-pointer transition-all duration-300 hover:shadow-md border-2",
            state.selectedStylist === "anyone" ? "border-primary bg-primary/5" : "border-transparent hover:border-primary/20"
          )}
          onClick={() => selectStylist("anyone")}
        >
          <CardContent className="p-6 flex flex-col items-center text-center gap-4">
            <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground">
              <Users className="w-10 h-10" />
            </div>
            <div>
              <p className="font-semibold text-lg text-foreground">Kdokoliv</p>
              <p className="text-sm text-muted-foreground">Nejbližší volný termín</p>
            </div>
          </CardContent>
        </Card>

        {stylists.map((stylist) => (
          <Card
            key={stylist.id}
            className={cn(
              "cursor-pointer transition-all duration-300 hover:shadow-md border-2",
              state.selectedStylist !== "anyone" && state.selectedStylist?.id === stylist.id
                ? "border-primary bg-primary/5"
                : "border-transparent hover:border-primary/20"
            )}
            onClick={() => selectStylist(stylist)}
          >
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={stylist.avatarUrl}
                alt={stylist.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm"
              />
              <div>
                <p className="font-semibold text-lg text-foreground">{stylist.name}</p>
                <p className="text-sm text-muted-foreground">{stylist.specialty}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" size="lg" onClick={prevStep}>
          Zpět
        </Button>
        <Button
          size="lg"
          onClick={nextStep}
          disabled={!state.selectedStylist}
        >
          Pokračovat k termínu
        </Button>
      </div>
    </div>
  );
}
