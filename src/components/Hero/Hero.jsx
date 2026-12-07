import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Hero.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ---------- content ---------- */

const HEADLINE = "I turn designs into living code.";

const LINES = [
  [{ text: "I" }, { text: "turn" }, { text: "designs", id: "designs" }],
  [{ text: "into" }, { text: "living" }, { text: "code.", id: "code" }],
];

const CODE_BG = `import { useGSAP } from "@gsap/react";

export default function Hero() {
  const hero = useRef(null);

  useGSAP(() => {
    gsap.from(".char", {
      yPercent: 120,
      stagger: 0.025,
      ease: "expo.out",
    });
  }, { scope: hero });

  return (
    <section ref={hero} className="hero">
      <h1>I turn designs into living code.</h1>
    </section>
  );
}

const developer = {
  name: "Shubham Tayde",
  stack: ["React", "JavaScript", "CSS", "GSAP"],
  superpower: "Figma → React",
  learning: "MERN",
};`;

const TOOLS = [
  { label: "Figma", icon: "◆", className: "hx-chip--1", depth: 40 },
  { label: "React", icon: "⚛", className: "hx-chip--2", depth: -30 },
  { label: "GSAP", icon: "≋", className: "hx-chip--3", depth: 55 },
  { label: "JavaScript", icon: "JS", className: "hx-chip--4", depth: -45 },
  { label: "CSS", icon: "#", className: "hx-chip--5", depth: 25 },
];

const MARQUEE = [
  "Frontend Developer",
  "Figma → React",
  "Pixel-perfect UI",
  "Motion with GSAP",
  "Available for work",
];

const formatTime = () =>
  new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(new Date());

/* The headline is rendered twice (design layer + code layer) with
   identical markup so both layers line up letter for letter. */
function Headline({ layer }) {
  return LINES.map((line, li) => (
    <span className="hx-line" key={li} aria-hidden="true">
      {line.map((word, wi) => (
        <Fragment key={wi}>
          <span className={`hx-word${word.id ? ` hx-word--${word.id}` : ""}`}>
            {[...word.text].map((ch, ci) => (
              <span className="hx-char" key={ci}>
                {ch}
              </span>
            ))}

            {layer === "design" && word.id === "designs" && (
              <span className="hx-select">
                <span className="hx-handle hx-handle--tl" />
                <span className="hx-handle hx-handle--tr" />
                <span className="hx-handle hx-handle--bl" />
                <span className="hx-handle hx-handle--br" />
                <span className="hx-select-dims" data-dims>
                  0 × 0
                </span>
              </span>
            )}
          </span>
          {wi < line.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  ));
}

export default function Hero() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 15000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      const stage = stageRef.current;
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /* ---------- the code lens ---------- */
      const proxy = { x: 0, y: 0, r: 0 };
      let hovering = false;
      let pressed = false;
      let wanderTween;
      let wanderDelay;

      const apply = () => {
        stage.style.setProperty("--x", `${proxy.x}px`);
        stage.style.setProperty("--y", `${proxy.y}px`);
        stage.style.setProperty("--r", `${proxy.r}px`);
      };

      const baseRadius = () => gsap.utils.clamp(70, 170, stage.offsetWidth * 0.11);

      proxy.x = stage.offsetWidth * 0.78;
      proxy.y = stage.offsetHeight * 0.66;
      apply();

      const xTo = gsap.quickTo(proxy, "x", {
        duration: reduce ? 0.01 : 0.55,
        ease: "power3.out",
        onUpdate: apply,
      });
      const yTo = gsap.quickTo(proxy, "y", {
        duration: reduce ? 0.01 : 0.55,
        ease: "power3.out",
        onUpdate: apply,
      });

      // when nobody is hovering, the lens drifts around on its own
      const wander = () => {
        if (hovering || reduce) return;
        const w = stage.offsetWidth;
        const h = stage.offsetHeight;
        wanderTween = gsap.to(proxy, {
          x: gsap.utils.random(w * 0.12, w * 0.88),
          y: gsap.utils.random(h * 0.3, h * 0.75),
          duration: gsap.utils.random(1.8, 2.8),
          ease: "sine.inOut",
          onUpdate: apply,
          onComplete: wander,
        });
      };

      const toLocal = (e) => {
        const rect = stage.getBoundingClientRect();
        const scale = stage.offsetWidth / rect.width; // stays correct while scroll-scaled
        return [(e.clientX - rect.left) * scale, (e.clientY - rect.top) * scale];
      };

      const onMove = (e) => {
        const [x, y] = toLocal(e);
        xTo(x);
        yTo(y);
      };

      const onEnter = (e) => {
        hovering = true;
        wanderTween?.kill();
        wanderDelay?.kill();
        onMove(e);
      };

      const onLeave = () => {
        hovering = false;
        wanderDelay = gsap.delayedCall(1, wander);
      };

      const onDown = (e) => {
        pressed = true;
        onEnter(e);
        gsap.to(proxy, {
          r: baseRadius() * 1.8,
          duration: 0.6,
          ease: "expo.out",
          onUpdate: apply,
        });
      };

      const onUp = () => {
        if (!pressed) return;
        pressed = false;
        gsap.to(proxy, {
          r: baseRadius(),
          duration: 0.9,
          ease: "elastic.out(1, 0.5)",
          onUpdate: apply,
        });
      };

      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerenter", onEnter);
      stage.addEventListener("pointerleave", onLeave);
      stage.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);

      /* ---------- live selection size in the Figma box ---------- */
      const dimsEl = root.querySelector("[data-dims]");
      const selectedWord = root.querySelector(".hx-design .hx-word--designs");

      const onResize = () => {
        if (dimsEl && selectedWord) {
          dimsEl.textContent = `${Math.round(selectedWord.offsetWidth)} × ${Math.round(
            selectedWord.offsetHeight
          )}`;
        }
        if (!pressed && proxy.r > 0) {
          proxy.r = baseRadius();
          apply();
        }
      };
      onResize();
      window.addEventListener("resize", onResize);

      /* ---------- the "designer" cursor ---------- */
      const cursorLoop = gsap
        .timeline({ repeat: -1, paused: true, defaults: { duration: 1.6, ease: "power2.inOut" } })
        .to(".hx-figma-cursor", { left: "54%", top: "4%" })
        .to(".hx-figma-cursor svg", { scale: 0.75, duration: 0.12, yoyo: true, repeat: 1 })
        .to(".hx-figma-cursor", { left: "82%", top: "56%", delay: 0.8 })
        .to(".hx-figma-cursor", { left: "22%", top: "60%", delay: 0.8 });

      /* ---------- floating tool chips (mouse parallax) ---------- */
      const chips = q(".hx-chip").map((chip) => ({
        depth: Number(chip.dataset.depth),
        x: gsap.quickTo(chip, "x", { duration: 1.2, ease: "power3.out" }),
        y: gsap.quickTo(chip, "y", { duration: 1.2, ease: "power3.out" }),
      }));

      const onRootMove = (e) => {
        if (reduce) return;
        const rect = root.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        chips.forEach((c) => {
          c.x(nx * c.depth);
          c.y(ny * c.depth);
        });
      };
      root.addEventListener("pointermove", onRootMove);

      /* ---------- magnetic buttons ---------- */
      const magnetCleanups = q("[data-magnetic]").map((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const my = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e) => {
          if (reduce) return;
          const r = el.getBoundingClientRect();
          mx((e.clientX - r.left - r.width / 2) * 0.35);
          my((e.clientY - r.top - r.height / 2) * 0.35);
        };
        const leave = () => {
          mx(0);
          my(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });

      /* ---------- marquee that reacts to scroll direction ---------- */
      const marquee = gsap.to(".hx-marquee-track", {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
        paused: reduce,
      });
      marquee.totalTime(marquee.duration() * 100); // lets it play backwards too

      if (!reduce) {
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = Math.min(Math.abs(self.getVelocity()) / 300, 5);
            gsap.to(marquee, {
              timeScale: self.direction * (1 + boost),
              duration: 0.25,
              overwrite: true,
              onComplete: () =>
                gsap.to(marquee, { timeScale: self.direction, duration: 1.2 }),
            });
          },
        });

        // headline sinks back as you scroll away
        gsap.to(stage, {
          yPercent: -10,
          scale: 0.94,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      }

      /* ---------- intro timeline ---------- */
      if (reduce) {
        gsap.set(".hx-ring", { opacity: 1 });
        proxy.r = baseRadius();
        apply();
      } else {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hx-bg", { opacity: 0, duration: 1.2, ease: "power2.out" })
          .from(".hx-topbar > *", { y: 20, opacity: 0, stagger: 0.1, duration: 0.8 }, "<0.1")
          .addLabel("chars", "<0.1")
          .from(q(".hx-design .hx-char"), {
            yPercent: 120,
            opacity: 0,
            rotate: 10,
            stagger: 0.025,
            duration: 1.1,
          }, "chars")
          .from(q(".hx-code .hx-char"), {
            yPercent: 120,
            opacity: 0,
            rotate: 10,
            stagger: 0.025,
            duration: 1.1,
          }, "chars")
          .from(".hx-frame-label, .hx-code-tag", { opacity: 0, x: -10, duration: 0.6 }, "-=0.6")
          .from(".hx-select", {
            scale: 0,
            opacity: 0,
            transformOrigin: "left top",
            duration: 0.7,
          }, "-=0.5")
          .from(".hx-handle", { scale: 0, stagger: 0.05, duration: 0.4, ease: "back.out(3)" }, "-=0.3")
          .from(".hx-select-dims", { y: -6, opacity: 0, duration: 0.4 }, "<")
          .from(".hx-figma-cursor", {
            opacity: 0,
            left: "0%",
            top: "100%",
            duration: 1.2,
            ease: "power3.out",
          }, "<")
          .to(".hx-ring", { opacity: 1, duration: 0.3 }, "-=0.4")
          .to(proxy, {
            r: baseRadius(),
            duration: 1,
            ease: "back.out(1.6)",
            onUpdate: apply,
            onComplete: () => {
              wander();
              cursorLoop.play();
            },
          }, "<")
          .from(".hx-chip", {
            scale: 0,
            opacity: 0,
            stagger: 0.08,
            duration: 0.7,
            ease: "back.out(2)",
          }, "-=0.8")
          .from(".hx-bottom > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.9 }, "-=0.8")
          .from(".hx-marquee", { opacity: 0, y: 20, duration: 1 }, "-=0.7");
      }

      return () => {
        wanderTween?.kill();
        wanderDelay?.kill();
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerenter", onEnter);
        stage.removeEventListener("pointerleave", onLeave);
        stage.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("resize", onResize);
        root.removeEventListener("pointermove", onRootMove);
        magnetCleanups.forEach((fn) => fn());
      };
    },
    { scope: rootRef }
  );

  return (
    <section className="hx" id="home" ref={rootRef}>
      <div className="hx-bg" aria-hidden="true" />

      {TOOLS.map((tool) => (
        <div
          key={tool.label}
          className={`hx-chip ${tool.className}`}
          data-depth={tool.depth}
          aria-hidden="true"
        >
          <span className="hx-chip-inner">
            <b>{tool.icon}</b> {tool.label}
          </span>
        </div>
      ))}

      <div className="hx-container">
        <div className="hx-topbar">
          <p className="hx-intro">
            <span className="hx-dot" /> HELLO, I'M SHUBHAM TAYDE
          </p>
          <p className="hx-meta">
            FRONTEND DEVELOPER <span>/</span> PUNE, IN <span>/</span> {time} IST
          </p>
        </div>

        <div className="hx-stage" ref={stageRef}>
          {/* Layer 1: the design (what you see by default) */}
          <div className="hx-layer hx-design" aria-hidden="true">
            <span className="hx-frame-label">
              <i>#</i> Hero / Desktop
            </span>

            <div className="hx-headline">
              <Headline layer="design" />
            </div>

            <div className="hx-figma-cursor">
              <svg viewBox="0 0 24 24">
                <path d="M4 3v16l4.5-4 3 6.5 2.5-1-3-6.5H17z" />
              </svg>
              <span>Designer</span>
            </div>
          </div>

          {/* Layer 2: the code (revealed through the lens) */}
          <div className="hx-layer hx-code">
            <pre className="hx-code-bg" aria-hidden="true">
              {CODE_BG}
            </pre>

            <span className="hx-code-tag hx-code-tag--open" aria-hidden="true">
              &lt;h1 className="hero"&gt;
            </span>

            <h1 className="hx-headline" aria-label={HEADLINE}>
              <Headline layer="code" />
            </h1>

            <span className="hx-code-tag hx-code-tag--close" aria-hidden="true">
              &lt;/h1&gt;
            </span>
          </div>

          <div className="hx-ring" aria-hidden="true">
            <span>&lt;/&gt; code view</span>
          </div>
        </div>

        <div className="hx-bottom">
          <p className="hx-desc">
            Frontend developer with <strong>2+ years</strong> of experience turning
            Figma designs into fast, responsive, production-ready interfaces with
            React, JavaScript and a little bit of motion magic.
          </p>

          <div className="hx-actions">
            <a href="#projects" className="hx-btn hx-btn--primary" data-magnetic>
              View my projects <span aria-hidden="true">↗</span>
            </a>
            {/* Put your resume PDF in /public with this exact name */}
            <a
              href="/Shubham-Tayde-Resume.pdf"
              className="hx-btn hx-btn--ghost"
              data-magnetic
              download
            >
              Resume <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hx-side">
            <p className="hx-hint">
              <span className="hx-hint--hover">↖ Move across the headline to see the code</span>
              <span className="hx-hint--touch">↖ Tap the headline to peek at the code</span>
            </p>
            <div className="hx-socials">
              <a href="https://github.com/shubhamTayde20" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/shubham-tayde-20/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="mailto:shubhamtayde20@gmail.com">Email</a>
            </div>
          </div>
        </div>
      </div>

      <div className="hx-marquee" aria-hidden="true">
        <div className="hx-marquee-track">
          {[0, 1].map((copy) => (
            <div className="hx-marquee-group" key={copy}>
              {MARQUEE.map((item, i) => (
                <span key={i} className={i % 2 ? "is-outline" : ""}>
                  {item} <b>✦</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}