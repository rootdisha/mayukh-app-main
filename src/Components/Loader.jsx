import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lottie from "lottie-react";
import Loading from "../Animation/Animation - 1751180310051.json"

const Loader = ({ onFinish }) => {
  const loaderRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onFinish, 1000);
      },
    });

    tl.fromTo(
      loaderRef.current,
      { opacity: 1 },
      { opacity: 0, duration: 1.5, ease: "power2.inOut" }
    );
  }, [onFinish]);

  return (
    <div
      ref={loaderRef}
className="fixed top-0 left-0 w-full h-full bg-[conic-gradient(at_bottom_right,_var(--tw-gradient-stops))] from-[#2aaf74] via-[#4ed99c] to-[#d1ebfe] flex items-center justify-center z-[9999]"
    >
    <Lottie animationData={Loading} loop={true} className="w-64 h-64" />    </div>
  );
};

export default Loader;
