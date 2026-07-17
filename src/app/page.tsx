import { Wizard } from "@/components/reservation/Wizard";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Dekorativní pozadí */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none -z-10" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <div className="py-6 md:py-8">
        <Wizard />
      </div>
    </main>
  );
}
