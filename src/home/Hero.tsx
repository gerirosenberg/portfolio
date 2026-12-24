export default function Hero() {
  return (
    <div className="flex flex-col gap-4 px-5 py-7 md:flex-row md:flex-wrap md:gap-2 md:px-16 md:pt-11 md:pb-9">
      <div className="flex flex-col gap-4 md:flex-[1_1_400px] md:gap-5">
        <h1 className="text-[30px] leading-[1.15] font-semibold md:text-[42px]">
          Maps and data viz for climate equity and conservation
        </h1>
        <p className="max-w-125 leading-[1.6] text-muted">
          I build the maps and data behind tools that help people make the case
          for planting more trees. For nearly five years at American Forests, I
          was one of two data engineers behind Tree Equity Score. My role grew
          from building the data pipeline to developing the features,
          interactive maps, and data stories on top of it. I spend my winters
          training for ultramarathons and my summers backpacking in the PNW
          mountains. Reach out if you'd like to talk maps, trees, or trail.
        </p>
        <div className="flex gap-5 font-mono md:gap-6">
          <a href="#work" className="py-2.5 underline hover:text-moss md:py-0">
            See the work
          </a>
          <a
            href="#resume"
            className="py-2.5 underline hover:text-moss md:py-0"
          >
            Download resume
          </a>
        </div>
      </div>
      <div
        id="map"
        className="h-55 border-2 border-ink bg-map md:h-90 md:flex-[1_1_420px]"
      />
    </div>
  );
}
