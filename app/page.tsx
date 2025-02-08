import Socials from "@/app/ui/socials";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-mono)]">
      <main className="flex flex-col gap-8 row-start-2">
        <h1 className="text-2xl/7 font-bold">
          Rodrigo He
        </h1>
        <p className="max-w-xl">
          A new graduate of the BSEng program from the University of Victoria, brings a strong foundation in software engineering and hands-on experience in software development, data engineering, and business analysis...
        </p>
        <p className="font-bold">
          #OpenToWork
        </p>

        <div className="flex gap-4 flex-row self-center">
          <Socials />
        </div>
      </main>
    </div>
  );
}
