function Section1({ onToggle }) {
  return (
    <div className="absolute top-0 left-0 z-20 w-full px-[23%] py-[5%]">
      <div className="w-[50%] text-white">
        <h3 className="text-3xl leading-[1.4]">
          At Thirtysixstudio, we build digital assets and immersive experiences
          for purposeful brands.
        </h3>
        <p className="text-sm mt-7 w-[90%]">
          We're a boutique production studio focused on design, animation, and
          technology.
        </p>
        <p className="mt-7">Scroll</p>
      </div>

      <div className="flex items-center justify-center h-screen">
        <h1
          onClick={onToggle}
          className="text-[14.9rem] font-normal tracking-tight leading-none text-white cursor-pointer pointer-events-auto"
          style={{ pointerEvents: "auto" }}
        >
          Thirtysixstudio
        </h1>
      </div>
    </div>
  );
}

export default Section1;