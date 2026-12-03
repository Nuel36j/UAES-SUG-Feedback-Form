import Image from "next/image";
import SurveyForm from "@/components/survey/SurveyForm";
import logo from "../public/images/uaes-logo.jpg";
import gate from "../public/images/campus-gate.jpg";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-green-50">
       <header className="flex items-center justify-between gap-3 bg-white px-4 py-3 shadow-sm sm:px-6">
        <Image
          src={logo}
          alt="University of Agriculture and Environmental Sciences, Umuagwo"
          priority
          className="h-8 max-w-[55%] object-contain object-left sm:h-12"
        />
        <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-900 sm:px-4 sm:py-1.5 sm:text-sm">
          Anonymous Feedback
        </span>
      </header>

      <section className="relative overflow-hidden bg-green-950 px-4 pb-24 pt-8 text-white sm:px-6 sm:pt-10">
        <div className="absolute inset-y-0 right-0 w-full sm:w-3/5">
          <Image
            src={gate}
            alt="UAES main gate"
            fill
            priority
            sizes="(min-width: 640px) 60vw, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, #052e16, rgba(5,46,22,0.8), transparent)",
            }}
          />
          <div className="absolute inset-0 bg-green-950/70 sm:hidden" />
        </div>

        <div className="relative">
          <h1 className="text-3xl font-extrabold sm:text-5xl">
            UAES <span className="text-green-400">Student Voice</span>
          </h1>
          <p className="mt-2 text-base italic sm:text-lg">Your Feedback. A Better UAES.</p>
          <p className="mt-4 max-w-md text-sm text-green-100">
            Help us evaluate the SUG government. Be honest, be bold, and let your
            voice be heard.
          </p>
        </div>
      </section>

      <div className="relative z-10 -mt-16 px-4 pb-10">
        <SurveyForm />
      </div>

      <footer className="bg-green-950 px-6 py-5 text-center text-sm text-green-100">
        <p>Your responses are confidential. Together for a Better UAES.</p>
        <p className="mt-2">
          Brought to you by The Office of the Secretary General
          <br />
          Comr. Prosper Chimezirim Onuekwusi (Aluta Structure)
        </p>
</footer>
    </main>
  );
}