"use client";

import { useState } from "react";
import { Service, Stylist } from "@/lib/data";
import { Step1Services } from "./Step1Services";
import { Step2Stylist } from "./Step2Stylist";
import { Step3DateTime } from "./Step3DateTime";
import { Step4Details } from "./Step4Details";
import { Step5Confirmation } from "./Step5Confirmation";
import { SummaryBar } from "./SummaryBar";
import { Button } from "@/components/ui/button";
import { CalendarPlus, Scissors } from "lucide-react";

export type ReservationState = {
  step: number;
  selectedServices: Service[];
  selectedStylist: Stylist | null | "anyone";
  selectedDate: Date | null;
  selectedTime: string | null;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    notes: string;
  };
  bookingRef?: string;
};

const initialState: ReservationState = {
  step: 0, // 0 = Welcome View
  selectedServices: [],
  selectedStylist: null,
  selectedDate: null,
  selectedTime: null,
  customerDetails: {
    name: "",
    email: "",
    phone: "",
    notes: "",
  },
};

export function Wizard() {
  const [state, setState] = useState<ReservationState>(initialState);

  const nextStep = () => {
    setState((s) => ({ ...s, step: s.step + 1 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const prevStep = () => {
    setState((s) => ({ ...s, step: s.step - 1 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateState = (updates: Partial<ReservationState>) => {
    setState((s) => ({ ...s, ...updates }));
  };

  const resetWizard = () => {
    setState(initialState);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const startWizard = () => {
    setState({ ...initialState, step: 1 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (state.step === 0) {
    return (
      <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center space-y-12 px-4 min-h-[60vh] animate-in fade-in zoom-in-95 duration-500">
        <header className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-foreground">
            Studio <span className="font-semibold text-primary">Elegance</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dopřejte si prémiovou péči o vaše vlasy. Rezervujte si svůj termín online během několika vteřin.
          </p>
        </header>

        <Button size="lg" className="text-lg h-14 px-8" onClick={startWizard}>
          <CalendarPlus className="w-6 h-6 mr-3" />
          Nová rezervace
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 min-h-[600px] relative">
      {state.step < 5 ? (
        <div className="flex flex-col lg:flex-row items-start">
          {/* Hlavní obsah wizardu */}
          <div className="w-full lg:w-[calc(100%-24rem)] lg:pr-8 pb-24 md:pb-0">
            {state.step === 1 && (
              <Step1Services state={state} updateState={updateState} nextStep={nextStep} />
            )}
            {state.step === 2 && (
              <Step2Stylist state={state} updateState={updateState} nextStep={nextStep} prevStep={prevStep} />
            )}
            {state.step === 3 && (
              <Step3DateTime state={state} updateState={updateState} nextStep={nextStep} prevStep={prevStep} />
            )}
            {state.step === 4 && (
              <Step4Details state={state} updateState={updateState} nextStep={nextStep} prevStep={prevStep} />
            )}
          </div>

          {/* Fixní Plovoucí Summary */}
          <div className="w-full lg:w-80 lg:fixed lg:top-4 lg:right-[max(1rem,calc((100vw-1280px)/2+1rem))] lg:h-[calc(100vh-2rem)] lg:overflow-y-auto z-50 mt-8 lg:mt-0 hide-scrollbar pb-10">
            <SummaryBar state={state} resetWizard={resetWizard} />
          </div>
        </div>
      ) : (
        /* Krok 5 - Centrované potvrzení */
        <div className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center py-12 px-4 min-h-[60vh]">
          <Step5Confirmation state={state} resetWizard={resetWizard} startWizard={startWizard} />
        </div>
      )}
    </div>
  );
}
