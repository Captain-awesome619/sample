import React, { useRef } from "react";
import "./header.css";
import CTA from "./CTA";
import ME from "../../assets/picture5.jpg";
import HeaderSocials from "./HeaderSocials";
import { Link } from "react-scroll";
import Quote from "../quote/Quote";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Header = () => {
  const h5Ref = useRef(null);
  const h1Ref = useRef(null);
  const h6Ref = useRef(null);
  const ctaRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { opacity: 0, duration: 1.5, ease: "power3.out" },
    });

    tl.from(h5Ref.current, { y: -50 }) // from top
      .from(h1Ref.current, { x: -100 }, "-=0.5") // from left
      .from(h6Ref.current, { x: 100 }, "-=0.5") // from right
      .from(ctaRef.current, { y: 50 }, "-=0.3"); // from below
  }, []);

  return (
    <div id="head" className="head1">
      <header>
        <div className="container header__container">
          <div className="inner">
            {/* h5 slides in from top */}
            <h5 ref={h5Ref}>Hello</h5>

            {/* h1 slides in from left */}
            <h1 ref={h1Ref} className="multi">
              Your On-Demand Freelancer Agency
            </h1>

            {/* h6 slides in from right */}
            <h6 ref={h6Ref} className="text-light">
              <span className="text-l2">We unite</span> top Freelancers{" "}
              <span className="text-l2">under</span> one roof,
              flexible,fast,escrow-protected.
            </h6>
          </div>

          {/* CTA slides in from below */}
          <div ref={ctaRef}>
            <CTA />
          </div>

          <HeaderSocials />

          <div className="over">
            <div className="me">
              <img loading="lazy" src={ME} alt="ME" className="meimg" />
            </div>
          </div>

          <Link to="contact" smooth={500} spy={true} className="scroll__down">
            Scroll Down
          </Link>
        </div>
      </header>

      <Quote />
    </div>
  );
};

export default Header;
