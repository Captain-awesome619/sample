"use client";
import React, { useRef } from "react";
import "./about.css";
import ME from "../../assets/download (1).png";
import { FaAward } from "react-icons/fa";
import { SiBookstack } from "react-icons/si";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import imp from "../../assets/OutOne.png";
import diet from "../../assets/diet.png";
import order from "../../assets/order.png";
import buy from "../../assets/buy.png";
import assistant from "../../assets/assistant.png";
import alternate from "../../assets/alternate.png";
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const AboutData = [
    {
      id: 1,
      title: "coolest GIF keyboards",
      subtitle: "Animated keycap designs for expressive typing.",
      images: imp,
    },
    {
      id: 2,
      title: "The anti-diet nutrition app.",
      subtitle:
        "Personalized, sustainable nutrition without restrictive dieting.",
      images: diet,
    },
    {
      id: 3,
      title: "Order. Pay. Enjoy.",
      subtitle: "Seamless ordering and secure payments for on-demand delivery.",
      images: order,
    },
    {
      id: 4,
      title: "Buy, sell or rent properties all across Romania",
      subtitle:
        "Comprehensive property listings with verified agents and smart search.",
      images: buy,
    },
    {
      id: 5,
      title: "Your Unique Personal Assistant",
      subtitle:
        "AI-powered task automation, scheduling and reminders tailored to you.",
      images: assistant,
    },
    {
      id: 6,
      title: "An entirely new way to manage tasks for business",
      subtitle:
        "Drone imagery pipeline for photogrammetry and accurate 3D reconstruction.",
      images: alternate,
    },
  ];

  const aboutRef = useRef(null);
  const imgRef = useRef(null);
  const cardsRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // 👇 Image slides in from left
      gsap.from(imgRef.current, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 80%",
        },
      });

      // 👇 Animate each about__card (slide up + fade in)
      const cards = gsap.utils.toArray(".about__card");
      cards.forEach((card) => {
        const icon = card.querySelector(".about__icon");
        const title = card.querySelector("h5");
        const small = card.querySelector("small");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });

        tl.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        })
          .from(icon, { y: 20, opacity: 0, duration: 0.4 }, "-=0.3")
          .from(title, { y: 20, opacity: 0, duration: 0.4 }, "-=0.2")
          .from(small, { y: 20, opacity: 0, duration: 0.4 }, "-=0.2");
      });

      // 👇 Animate case study top and bottom cards
      gsap.from(".casee-card:nth-child(-n+3)", {
        y: -80,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".casee-card:nth-child(1)",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".casee-card:nth-child(n+4)", {
        y: 80,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".casee-card:nth-child(4)",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

     
      gsap.from(paragraphRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: "top 90%",
        },
      });

      gsap.from(buttonRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: buttonRef.current,
          start: "top 95%",
        },
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={aboutRef}>
      <div className="container about__container">
        {/* 👇 Slides from left */}
        <div className="about__me" ref={imgRef}>
          <div className="about__me-image">
         
          </div>
        </div>

        {/* 👇 Cards with internal sequential animation */}
        <div className="about__content">
          <div className="about__cards" ref={cardsRef}>
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Transparent Workflows</h5>
              <small>
                Clear, trackable processes that let you see every step of your
                project in real time.
              </small>
            </article>

            <article className="about__card">
              <SiBookstack className="about__icon" />
              <h5>Top Freelancers, Verified</h5>
              <small>
                Work only with vetted professionals who have proven skills and
                verified experience.
              </small>
            </article>

            <article className="about__card">
              <SiBookstack className="about__icon" />
              <h5>Fast Turnaround</h5>
              <small>
                Connect with trusted experts carefully screened for quality and
                reliability.
              </small>
            </article>

            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Escrow Secured</h5>
              <small>
                Your payments are safely held until work is completed to your
                satisfaction.
              </small>
            </article>
          </div>
        </div>
      </div>

      {/* 👇 Portfolio Section */}
      <div style={{ marginTop: 100 }}>
        <div style={{ textAlign: "center" }}>
          <h5 style={{ fontSize: 15 }}>Portfolio</h5>
          <h3 style={{ fontSize: 20 }}>Case Studies</h3>
        </div>

        <div
          style={{
            width: "80%",
            margin: "50px auto 0",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
            justifyItems: "stretch",
            alignItems: "start",
          }}
          className="case-studies-grid"
        >
          {AboutData.map((item, index) => (
            <article className="casee-card" key={index}>
              <img src={item.images} alt={item.title} loading="lazy" />
              <h5
                style={{
                  fontSize: 18,
                  marginTop: 20,
                  paddingLeft: 10,
                }}
              >
                {item.title}
              </h5>
              <div
                style={{
                  paddingTop: 10,
                  paddingLeft: 10,
                  paddingBottom: 40,
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                  }}
                  className="text-[9px]"
                >
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
