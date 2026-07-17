"use client";

import { useState, useMemo } from "react";
import { ReservationState } from "./Wizard";
import { Button } from "@/components/ui/button";
import { generateTimeSlots } from "@/lib/data";
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  startOfWeek, 
  endOfWeek,
  isBefore,
  startOfDay
} from "date-fns";
import { cs } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  state: ReservationState;
  updateState: (updates: Partial<ReservationState>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export function Step3DateTime({ state, updateState, nextStep, prevStep }: Props) {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));
  const today = startOfDay(new Date());

  const timeSlots = useMemo(() => generateTimeSlots(), []);

  // Calendar logic
  const daysInMonth = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  // Simulate dynamically filtered slots based on stylist and date
  const filteredSlots = useMemo(() => {
    if (!state.selectedDate) return [];
    
    // Mock random filtering based on day to simulate real DB
    let slots = [...timeSlots];
    const dayOfMonth = state.selectedDate.getDate();
    
    // Random mock logic
    if (dayOfMonth % 2 === 0) {
      slots = slots.filter((_, i) => i % 2 !== 0 || i === 0);
    } else {
      slots = slots.filter((_, i) => i % 3 !== 0);
    }
    
    if (state.selectedStylist && state.selectedStylist !== "anyone") {
      slots = slots.slice(0, 8);
    }

    return slots;
  }, [state.selectedDate, state.selectedStylist, timeSlots]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="mb-8 relative inline-block">
        <h2 className="text-4xl font-bold tracking-tight text-foreground relative z-10">
          Výběr termínu
        </h2>
        <div className="absolute bottom-1 left-0 w-full h-3 bg-primary/30 -z-10 rounded-full" />
        <p className="text-lg text-muted-foreground mt-2">Kdy se vám to hodí nejvíce?</p>
      </div>

      <div className="space-y-8">
        {/* Kalendář */}
        <div className="bg-white rounded-3xl border border-border p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-medium text-lg capitalize">
              {format(currentMonth, "LLLL yyyy", { locale: cs })}
            </h3>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={handlePrevMonth} disabled={isBefore(currentMonth, startOfMonth(today))}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={handleNextMonth}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-sm font-medium text-muted-foreground">
            <div>Po</div><div>Út</div><div>St</div><div>Čt</div><div>Pá</div><div>So</div><div>Ne</div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((day, idx) => {
              const isPast = isBefore(day, today);
              const isSelected = state.selectedDate && isSameDay(day, state.selectedDate);
              const isCurrentMonth = isSameMonth(day, currentMonth);

              return (
                <button
                  key={idx}
                  disabled={isPast || !isCurrentMonth}
                  onClick={() => updateState({ selectedDate: day, selectedTime: null })}
                  className={cn(
                    "aspect-square flex items-center justify-center rounded-xl text-sm transition-all duration-200 border-2",
                    !isCurrentMonth ? "opacity-0 pointer-events-none" : "",
                    isPast ? "text-muted-foreground/30 border-transparent cursor-not-allowed" : "hover:border-primary/20 hover:bg-primary/5 cursor-pointer",
                    isSelected ? "bg-primary text-primary-foreground border-primary shadow-md hover:bg-primary" : "border-transparent bg-muted/20"
                  )}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dostupné časy */}
        <div className={cn("transition-all duration-500", state.selectedDate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none")}>
          <h3 className="font-medium mb-4 text-foreground text-lg">
            Dostupné časy pro {state.selectedDate ? format(state.selectedDate, "d. MMMM", { locale: cs }) : ""}
          </h3>
          {filteredSlots.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {filteredSlots.map((time) => {
                const isSelected = state.selectedTime === time;
                return (
                  <Button
                    key={time}
                    variant={isSelected ? "default" : "outline"}
                    className={cn("h-12 w-full", isSelected ? "" : "bg-white hover:border-primary/50 hover:bg-primary/5")}
                    onClick={() => updateState({ selectedTime: time })}
                  >
                    {time}
                  </Button>
                );
              })}
            </div>
          ) : (
            <p className="text-muted-foreground p-4 bg-muted/50 rounded-xl text-center">V tento den nejsou žádné volné termíny. Zkuste vybrat jiný den.</p>
          )}
        </div>
      </div>

      <div className="flex justify-between pt-4 border-t border-border/50">
        <Button variant="outline" size="lg" onClick={prevStep}>
          Zpět
        </Button>
        <Button
          size="lg"
          onClick={nextStep}
          disabled={!state.selectedDate || !state.selectedTime}
        >
          Pokračovat k údajům
        </Button>
      </div>
    </div>
  );
}
