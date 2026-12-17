
import Button from "@/components/common/Button";

export default function Hero() {
  return (
    <section className="relative min-h-[720px] overflow-hidden bg-[#1B1B1B]">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

      <div className="container-main relative flex min-h-[720px] items-center py-24 text-white">
        <div className="max-w-3xl">

          <div className="mb-8 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#F36B32]" />
            <p className="text-xs font-bold tracking-[0.3em] text-white/80">
              SANDS STUDIO · INTERIOR DESIGN
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
            Spaces that inspire.
            <br />
            Living that
            <span className="text-[#F36B32]"> feels.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            We transform spaces into meaningful experiences through
            thoughtful design, creativity and attention to detail.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/business">
              Explore Our Business
            </Button>

            <Button href="/about" variant="outline">
              Discover Our Story
            </Button>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 right-0 hidden bg-[#F36B32] px-12 py-7 text-white md:block">
        <p className="text-xs font-semibold tracking-widest">
          DESIGNED AROUND YOU
        </p>
      </div>

    </section>
  );
}
