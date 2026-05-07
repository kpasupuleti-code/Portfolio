// Nextjs
import Image from "next/image";
import Head from "next/head";
// ThreeJS hero animation
import GlitchBoy from "../components/home/glichBoy";
// Animation
import gsap from "gsap";
import { revealWhenScroll } from "../components/utils/animation";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// React
import { useEffect, useRef } from "react";
// Images import
import twitterIcon from "../public/assets/twitter-icon.svg";
import linkedinIcon from "../public/assets/linkdin-icon.svg";
import githubIcon from "../public/assets/github-icon.svg";
import emailIcon from "../public/assets/email-icon.svg";
import mediumIcon from "../public/assets/medium-icon.svg";

export default function Home() {
  const h1Ref = useRef(null);
  const h1SpanRef = useRef(null);
  const h2Ref = useRef(null);
  const arrowRef = useRef(null);
  const glitchBoyRef = useRef(null);
  // const glitchBoyRef2 = useRef(null);
  const backgroundRef = useRef(null);
  const arrowContentRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    animateUI();
    return () => {};
  }, []);

  const animateUI = () => {
    // Sets
    gsap.set(backgroundRef.current, {
      filter: "brightness(1)",
    });
    // Glithboy
    gsap.set(glitchBoyRef.current, {
      filter: "blur(0px) brightness(1)",
    });

    // Scroll animations
    gsap.to(glitchBoyRef.current, {
      filter: "blur(10px) brightness(0.6)",
      scale: 1.1,
      y: 50,
      scrollTrigger: {
        trigger: ".about",
        start: "top center",
        end: "top top",
        scrub: true,
        markers: false,
      },
    });

    gsap.set(arrowContentRef.current, {
      opacity: 0,
      y: -50,
    });
    // Init animations

    gsap.fromTo(
      h1Ref.current,
      { duration: 0.8, opacity: 0, x: 90 },
      { opacity: 1, x: 0, delay: 0.7 }
    );
    gsap.fromTo(
      h2Ref.current,
      { duration: 0.8, opacity: 0, x: -90 },
      { opacity: 1, x: 0, delay: 1.2 }
    );

    gsap.to(arrowContentRef.current, {
      duration: 1.5,
      opacity: 1,
      y: 0,
      delay: 1.5,
    });

    gsap.to(backgroundRef.current, {
      filter: "brightness(0.6)",
      scrollTrigger: {
        trigger: ".about",
        start: "top center",
        end: "top top",
        scrub: true,
        markers: false,
      },
    });
    // Parallel animations with H1
    // gsap.to(h1SpanRef.current, {
    //   y: -210,
    //   scrollTrigger: {
    //     trigger: h1SpanRef.current,
    //     start: "top center",
    //     end: "top top",
    //     scrub: true,
    //     markers: false
    //   }
    // });
    gsap.to(arrowRef.current, {
      autoAlpha: 0,
      scrollTrigger: {
        trigger: ".about",
        start: "top bottom",
        end: "+=300",
        scrub: true,
        toggleActions: "play none none reverse",
        markers: false,
      },
    });
    revealWhenScroll();
  };

  return (
    <>
      <div className="w-full overflow-x-hidden">
        <div className="relative h-screen w-full flex items-end justify-center">
          <h1
            ref={h1Ref}
            className="absolute opacity-0 top-8 md:top-[35%] left-6 md:left-[calc(40%-14rem)] z-[3] text-5xl md:text-5xl lg:text-6xl font-thin"
          >
            <span className="block" ref={h1SpanRef}>
              {" "}
              Hello! I&apos;m <br />
              <span className="font-normal" id="text-shuffle">
                KALYAN
                <br />
                PASUPULETI{" "}
              </span>
            </span>
          </h1>
          <div className=" absolute z-[5] h-screen w-screen"></div>
          <div ref={glitchBoyRef} className={`fixed z-[2] h-full w-screen`}>
            <GlitchBoy />
          </div>
          <h2
            ref={h2Ref}
            className="absolute opacity-0 top-48 md:top-[70%] left-6 md:left-[calc(50%+8rem)] lg:left-[calc(50%+10rem)] text-2xl lg:text-3xl font-thin z-[2] md:z-[1]"
          >
            <span className="hidden md:block">
              Senior Software Engineer
                <br />System Design & Scalability
                <br />Designing High-Performance Solutions
            </span>
            <span className="block md:hidden">
              Software Developer
              <br />System Design & Scalability
              <br />Designing High-Performance Solutions
            </span>
          </h2>
          <a
            ref={arrowRef}
            href="#about"
            className="absolute z-[8] bottom-32 md:bottom-6 left-1/2 transform -translate-x-1/2"
          >
            <div className="block" ref={arrowContentRef}>
              <Image
                className=""
                src="/assets/down-arrow.svg"
                width={31}
                height={31}
                alt="Down arrow"
              />
            </div>
          </a>
        </div>
        <div
          id="about"
          className="about absolute h-auto md:h-screen w-full flex z-[6] justify-center"
        >
          <div className="flex justify-center flex-col content-center center max-w-4xl p-8">
            <h1 className="text-center text-4xl lg:text-6xl py-2 md:py-5 reveal">
              About me
            </h1>
            <h3 className="text-center text-2xl lg:text-3xl font-extralight py-5 reveal">
             Over <b>12 years</b> of software development experience,
              focused on building scalable<b> backend and full-stack applications</b>. 
              Nowadays I work as a{" "}
              <b>Senior Java Developer</b> at{" "}
              <a href="https://www.breakthrubev.com/" target="_blank" rel="noreferrer">
                Breakthru Beverage Group
              </a>
              , developing high performance web applications.
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base lg:text-lg font-extralight py-5 reveal">
              <div>
                I have led the development and modernization of complex systems, 
                building resilient microservices, optimizing application performance, 
                and implementing robust CI/CD pipelines. My work has improved system scalability, 
                reduced processing times, and enabled seamless integration across distributed platforms.
                <br />
                <br />
                My strong system design and performance-driven mindset 
                comes from architecting and scaling enterprise applications in complex, high-demand environments.
              </div>
              <div>
                With expertise across backend systems and modern frontend technologies, 
                I build end-to-end solutions that handle high-volume data and real-time processing. 
                I focus on clean architecture, performance optimization, and delivering production-ready systems 
                that create measurable business impact.
                <br />
                <br />
                I have also played a key role in troubleshooting complex production issues, 
                implementing long-term solutions, and ensuring high system availability. 
                By collaborating with cross-functional teams.
              </div>
            </div>
            <div>
              <ul className="flex justify-center py-5 ">
                <li className="mr-6">
                  <a
                    href="https://www.linkedin.com/in/kalyan-p-50127b214/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Image className="" src={linkedinIcon} alt="Linkdin" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div
        ref={backgroundRef}
        className="fixed w-screen h-screen z-0 top-0 left-0 gradient-background "
      ></div>
    </>
  );
}
