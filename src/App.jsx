import React, { useEffect, useRef, useState } from "react";
import Canvas from "./Canvas";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import Navbar from "./Components/Navbar";
import Section1 from "./Components/Section1";
import gsap from "gsap";

function App() {
  const scrollRef = useRef(null);
  const locoScrollRef = useRef(null);
  const bgRef = useRef(null);

  const [scrollY, setScrollY] = useState(0);
  const [bgActive, setBgActive] = useState(false);

  // INIT LOCOMOTIVE
  useEffect(() => {
    locoScrollRef.current = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      lerp: 0.08,
    });

    locoScrollRef.current.on("scroll", (obj) => {
      setScrollY(obj.scroll.y);
    });

    return () => locoScrollRef.current.destroy();
  }, []);

  // 🔥 IMPORTANT: SET INITIAL CLIP PATH
  useEffect(() => {
    gsap.set(bgRef.current, {
      clipPath: "circle(0% at 50% 50%)",
    });
  }, []);

  // BACKGROUND TOGGLE
  const toggleBackground = () => {
    gsap.to(bgRef.current, {
      clipPath: bgActive
        ? "circle(0% at 50% 50%)"
        : "circle(150% at 50% 50%)",
      duration: 1,
      ease: "power4.inOut",
    });

    setBgActive(!bgActive);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* 🟠 BACKGROUND (REAL, VISIBLE) */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundColor: "#ff7a00",
        }}
      />

      {/* NAVBAR (UNCHANGED) */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* SCROLL CONTENT (TRANSPARENT BG) */}
      <div
        ref={scrollRef}
        data-scroll-container
        className="relative z-10 w-full min-h-screen pt-14 bg-transparent"
      >
        <div className="relative w-full min-h-screen">
          <Section1 onToggle={toggleBackground} />

          {data[0]?.map((c, i) => (
            <Canvas key={i} details={c} scrollY={scrollY} />
          ))}
        </div>

        {[1, 2, 3].map((index) => (
          <div key={index} className="relative w-full min-h-screen">
            {data[index].map((c, i) => (
              <Canvas key={i} details={c} scrollY={scrollY} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
