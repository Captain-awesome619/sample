"use client";
import React, { useRef } from "react";
import "./about.css";
import ME from "../../assets/portpic.JPG";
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
      id: 1,
      title: "The anti-diet nutrition app.",
      subtitle:
        "Personalized, sustainable nutrition without restrictive dieting.",
      images: diet,
    },
    {
      id: 1,
      title: "Order. Pay. Enjoy.",
      subtitle: "Seamless ordering and secure payments for on-demand delivery.",
      images: order,
    },
    {
      id: 1,
      title: "Buy, sell or rent properties all across Romania",
      subtitle:
        "Comprehensive property listings with verified agents and smart search.",
      images: buy,
    },
    {
      id: 1,
      title: "Your Unique Personal Assistant",
      subtitle:
        "AI-powered task automation, scheduling and reminders tailored to you.",
      images: assistant,
    },
    {
      id: 1,
      title: "RAn entirely new way to manage tasks for business",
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
      // Image slides in from left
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

      // Cards slide in from right
      gsap.from(cardsRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Paragraph slides in from right slightly after cards
      gsap.from(paragraphRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });

      // Button slides in from right last
      gsap.from(buttonRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: buttonRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={aboutRef}>
      {/* <h5>Get To Know</h5>
      <h2>About Me</h2> */}

      <div className="container about__container">
        {/* 👇 Slides from left */}
        <div className="about__me" ref={imgRef}>
          <div className="about__me-image">
            <img loading="lazy" src={ME} alt="me" />
          </div>
        </div>

        {/* 👇 Slides from right */}
        <div className="about__content">
          <div className="about__cards" ref={cardsRef}>
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5> Transparent Workflows</h5>
              <small>
                Clear, trackable processes that let you see every step of your
                project in real time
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

          {/* <p ref={paragraphRef}>
            Hello! My name is Ogunsola Toluwalase, and I'm a passionate
            Front-End Engineer specializing in crafting responsive web and
            mobile applications as well as modern landing pages. I have a strong
            understanding of front-end frameworks, API integration, and content
            management platforms like GraphCMS and Sanity.io. My expertise lies
            in building intuitive, user-friendly interfaces that deliver
            exceptional user experiences. I would be thrilled to bring my skills
            and creativity to your team and collaborate on impactful projects. I
            look forward to the opportunity to work with you!
          </p> */}

          {/* <a
            href="https://blog-mnvj.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            ref={buttonRef}
          >
            Check my AI powered Blog!
          </a> */}
        </div>
      </div>
      <div
        style={{
          marginTop: 100,
        }}
      >
        <div
          style={{
            textAlign: "center",
          }}
        >
          <h5
            style={{
              fontSize: 15,
            }}
          >
            Portfolio
          </h5>
          <h3
            style={{
              fontSize: 20,
            }}
          >
            Case Studies
          </h3>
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
            <article className="about_card" key={index}>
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
                className=" mt-[10px]"
              >
                <p
                  style={{
                    fontSize: 12,
                  }}
                  className=" text-[9px]"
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
