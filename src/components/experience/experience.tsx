"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./experience.module.css";

const chapters = [
  {
    name: "Overview",
    shortName: "Overview",
    atmosphere: "salon",
    title: "Bring your day together.",
    screen: "/tlc/screens/owner.webp",
    alt: "TLC owner overview with sample collections, bookings, team on duty and next appointments",
    label: "FOR SALON & BEAUTY BUSINESS OWNERS",
    role: "Owner app",
    heading: (
      <>
        Better days.
        <br />
        <em>Better business.</em>
      </>
    ),
    description:
      "One place to manage your beauty business and help customers find their next appointment.",
    details: ["Your appointments. Your people. Your daily picture."],
    note: "More room for the work you love.",
    companion: null,
  },
  {
    name: "Appointments",
    shortName: "Day",
    atmosphere: "salon",
    title: "Know who’s coming next.",
    screen: "/tlc/screens/schedule.webp",
    alt: "TLC team app showing an assigned appointment, its customer, services and confirmation status",
    label: "02 / A DAY THAT FLOWS",
    role: "Team app · Assigned appointments",
    heading: (
      <>
        Know who’s
        <br />
        <em>coming next.</em>
      </>
    ),
    description:
      "Plan the day at your desk. Give each professional a clear view of their appointments on the salon floor.",
    details: [
      "Appointments & walk-ins in your owner calendar",
      "Assigned visits in your team’s app",
    ],
    note: "One connected day. From desk to salon floor.",
    companion: {
      screen: "/tlc/screens/workspace-calendar.webp",
      label: "APPOINTMENT CALENDAR",
      caption:
        "The owner’s workspace — plan appointments and walk-ins by professional.",
      alt: "TLC owner desktop calendar with walk-in creation and appointments arranged by team member",
    },
  },
  {
    name: "Updates",
    shortName: "Updates",
    atmosphere: "care",
    title: "Less chasing. More clarity.",
    screen: "/tlc/screens/notifications.webp",
    alt: "TLC owner updates showing a sample appointment request from Ira Desai for a hair spa at 14:00",
    label: "03 / YOUR ATTENTION, WELL SPENT",
    role: "Owner app · Requests & updates",
    heading: (
      <>
        Less chasing.
        <br />
        <em>More clarity.</em>
      </>
    ),
    description:
      "See incoming appointment requests in one place, so you know what needs your attention and can get back to your customers.",
    details: [
      "Appointment requests, together",
      "Booking & payment update filters",
    ],
    note: "WhatsApp and voice assistance are planned features.",
    companion: null,
  },
  {
    name: "Team",
    shortName: "Team",
    atmosphere: "care",
    title: "Take care of your team.",
    screen: "/tlc/screens/team.webp",
    alt: "TLC owner team directory showing professionals, roles, branches, active status and salary entry points",
    label: "04 / THE PEOPLE BEHIND THE CRAFT",
    role: "Owner app · Team & salary",
    heading: (
      <>
        Take care
        <br />
        <em>of your team.</em>
      </>
    ),
    description:
      "Keep your people in view. Review salary and earnings in your workspace, with amounts owed and payments recorded separately.",
    details: [
      "People, roles & branches together",
      "Salary review, paid amounts & balances",
    ],
    note: "A clearer picture for the people behind every good day.",
    companion: {
      screen: "/tlc/screens/workspace-salary.webp",
      label: "SALARY & PAYMENTS",
      caption:
        "The owner’s workspace — review salary, paid amounts and balances. Fictional records; no money moves.",
      alt: "TLC salary workspace showing employee amounts to pay, paid so far, left to pay and needs-review status",
    },
  },
  {
    name: "Reports",
    shortName: "Reports",
    atmosphere: "salon",
    title: "Know where your business stands.",
    screen: "/tlc/screens/report.webp",
    alt: "TLC daily report with sample recognized revenue, collection trend, collections, outstanding invoice balances and expenses",
    label: "05 / THE BUSINESS BEHIND YOUR CRAFT",
    role: "Owner app · Daily report",
    heading: (
      <>
        Know where your
        <br />
        <em>business stands.</em>
      </>
    ),
    description:
      "See the day’s income, collections and outstanding balances together. Keep recorded expenses in view as you plan what comes next.",
    details: [
      "Collections & unpaid invoice balances",
      "Recorded expenses & daily trends",
    ],
    note: "Illustrative operational reporting, not a statutory accounting report.",
    companion: null,
  },
  {
    name: "Discovery",
    shortName: "Discover",
    atmosphere: "salon",
    title: "Help new customers find you.",
    screen: "/tlc/screens/discovery.webp",
    alt: "TLC customer app showing a sample upcoming visit and local studio listings with location, distance and services",
    label: "06 / GROW YOUR CIRCLE",
    role: "Customer app · Studio discovery",
    heading: (
      <>
        Help new customers
        <br />
        <em>find you.</em>
      </>
    ),
    description:
      "Your business is part of a wider circle. Help customers discover local studios, explore services and find their next appointment.",
    details: [
      "Local studios, locations & services",
      "A customer experience connected to your business",
    ],
    note: "Customer app preview. Listings and appointments are fictional.",
    companion: null,
  },
] as const;

// Preserve the approved first two transitions; repeat the same cadence for each chapter.
const MOTION = {
  firstMove: 1.12,
  interval: 2.36,
  turn: 0.88,
  fade: 0.18,
  reveal: 0.24,
} as const;
const transitions = chapters.slice(1).map((_, index) => {
  const start = MOTION.firstMove + index * MOTION.interval;
  return {
    start,
    switchAt: start + MOTION.turn / 2,
    settleAt: start + MOTION.turn,
  };
});
const JOURNEY = {
  duration: transitions[transitions.length - 1].settleAt + MOTION.reveal + 1,
  stops: [0, ...transitions.map(({ settleAt }) => settleAt + 0.65)],
  // The scroll distance per second retains the approved three-chapter pace.
  scrollPerSecond: { mobile: 3 / 5.6, desktop: 3.3 / 5.6 },
} as const;

function Device({
  index = 0,
  animated = false,
}: {
  index?: number;
  animated?: boolean;
}) {
  return (
    <div className={styles.device}>
      <div className={styles.phone} data-phone={animated ? "" : undefined}>
        <div className={styles.rail} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <i
              key={i}
              style={{ transform: `translateZ(${(i - 4) * 0.35}cqw)` }}
            />
          ))}
        </div>
        <div className={styles.back} aria-hidden="true">
          <div className={styles.cameraPlate}>
            <span className={styles.lens} />
            <span className={styles.lens} />
            <span className={styles.flash} />
            <span className={styles.sensor} />
          </div>
          <span className={styles.backEtching}>THE LOOK CIRCLE</span>
        </div>
        <div className={styles.front}>
          <div className={styles.glass}>
            {(animated ? chapters : [chapters[index]]).map((chapter, i) => (
              <Image
                key={chapter.screen}
                src={chapter.screen}
                alt={chapter.alt}
                fill
                sizes="(max-width: 900px) 240px, 360px"
                preload={animated && i === 0}
                loading={animated ? (i === 0 ? undefined : "eager") : "lazy"}
                fetchPriority={animated && i > 0 ? "low" : undefined}
                className={styles.screen}
                data-screen={animated ? i : undefined}
                style={animated && i > 0 ? { visibility: "hidden" } : undefined}
              />
            ))}
            <span className={styles.island} aria-hidden="true">
              <i />
            </span>
          </div>
          <span className={styles.reflection} aria-hidden="true" />
        </div>
        <span className={styles.powerButton} aria-hidden="true" />
        <span className={styles.volumeButton} aria-hidden="true" />
      </div>
      <div
        className={styles.deviceShadow}
        data-shadow={animated ? "" : undefined}
      />
    </div>
  );
}

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      {
        all: "all",
        mobile: "(max-width: 900px)",
        reduce: "(prefers-reduced-motion: reduce)",
        shortViewport: "(max-height: 599px)",
      },
      (context) => {
        const { mobile, reduce, shortViewport } = context.conditions!;
        const element = root.current;
        // The pinned composition needs room for copy, the phone and chapter controls.
        // Short viewports use the same readable sequence as reduced motion.
        if (!element || reduce || shortViewport) return;
        element.dataset.motion = "true";
        const select = gsap.utils.selector(element);
        const panels = select("[data-panel]");
        const screens = select("[data-screen]");
        const device = select("[data-device]");
        const phone = select("[data-phone]");
        const shadow = select("[data-shadow]");
        const atmospheres = select("[data-atmosphere]");
        const stageTop = select("[data-stage-top]");
        const inspect = select("[data-inspect]");
        const distance = () =>
          Math.min(window.innerWidth * (mobile ? 0.075 : 0.255), 390);
        gsap.set(panels.slice(1), { autoAlpha: 0, y: 18 });
        gsap.set(phone, { rotationY: -7, rotationZ: -3, rotationX: 2 });
        gsap.set(screens.slice(1), { autoAlpha: 0 });
        let currentChapter = -1;
        const syncChapter = (time: number) => {
          const chapter = transitions.filter(
            ({ switchAt }) => time >= switchAt,
          ).length;
          if (chapter !== currentChapter) {
            currentChapter = chapter;
            setActive(chapter);
          }
        };
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: () =>
              `+=${window.innerHeight * JOURNEY.duration * JOURNEY.scrollPerSecond[mobile ? "mobile" : "desktop"]}`,
            pin: select("[data-stage]")[0],
            scrub: 0.5,
            invalidateOnRefresh: true,
            // Refresh restores animation progress with animation callbacks suppressed.
            onRefresh: (self) => syncChapter(self.animation?.time() ?? 0),
          },
        });
        animation.current = timeline;
        transitions.forEach(({ start, switchAt, settleAt }, index) => {
          const next = index + 1;
          const right = next % 2 === 1;
          timeline
            .to(
              panels[index],
              { autoAlpha: 0, y: -14, duration: MOTION.fade },
              start - MOTION.fade,
            )
            .to(
              inspect,
              { autoAlpha: 0, duration: MOTION.fade },
              start - MOTION.fade,
            )
            .to(
              device,
              {
                x: () => distance() * (right ? 1 : -1),
                y: right ? (mobile ? 4 : -2) : 0,
                duration: MOTION.turn,
              },
              start,
            )
            .to(
              phone,
              {
                rotationY: right ? 353 : -7,
                rotationZ: right ? 3 : -3,
                rotationX: right ? -2 : 2,
                duration: MOTION.turn,
              },
              start,
            )
            .to(
              shadow,
              {
                scaleX: 0.55,
                opacity: 0.35,
                duration: MOTION.turn / 2,
                yoyo: true,
                repeat: 1,
              },
              start,
            )
            .set(screens[index], { autoAlpha: 0 }, switchAt)
            .set(screens[next], { autoAlpha: 1 }, switchAt)
            .to(
              atmospheres[index],
              { opacity: 0, duration: MOTION.turn },
              start,
            )
            .to(atmospheres[next], { opacity: 1, duration: MOTION.turn }, start)
            .to(
              panels[next],
              { autoAlpha: 1, y: 0, duration: MOTION.reveal },
              settleAt,
            )
            .to(inspect, { autoAlpha: 1, duration: MOTION.reveal }, settleAt);
          if (index === 0)
            timeline.to(
              stageTop,
              { autoAlpha: 0, duration: MOTION.fade },
              start - MOTION.fade,
            );
        });
        timeline.to({}, { duration: 1 }, JOURNEY.duration - 1);
        timeline.eventCallback("onUpdate", () => syncChapter(timeline.time()));
        timeline.scrollTrigger?.refresh();
        // Observe CSS viewport units separately: the pinned stage has an inline height.
        // This also handles height-only resizes that ScrollTrigger may otherwise ignore.
        let frame = 0;
        let previousSize = "";
        const observer = new ResizeObserver(([entry]) => {
          const size = `${entry.contentRect.width}:${entry.contentRect.height}`;
          if (size === previousSize) return;
          const initial = previousSize === "";
          previousSize = size;
          if (initial) return;
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() =>
            timeline.scrollTrigger?.refresh(),
          );
        });
        if (viewport.current) observer.observe(viewport.current);
        return () => {
          observer.disconnect();
          cancelAnimationFrame(frame);
          animation.current = null;
          delete element.dataset.motion;
        };
      },
      root,
    );
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    // Pinning changes the document height after the browser first resolves a fragment.
    // Realign an initial editorial link after loading and the final pin measurement.
    const fragment = window.location.hash;
    if (!fragment) return;
    let id: string;
    try {
      id = decodeURIComponent(fragment.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target || root.current?.contains(target)) return;
    let frame = 0;
    let disposed = false;
    const alignFragment = () => {
      void document.fonts.ready.then(() => {
        if (disposed || window.location.hash !== fragment) return;
        frame = requestAnimationFrame(() => {
          animation.current?.scrollTrigger?.refresh();
          target.scrollIntoView({ behavior: "instant" });
        });
      });
    };
    if (document.readyState === "complete") alignFragment();
    else window.addEventListener("load", alignFragment, { once: true });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("load", alignFragment);
    };
  }, []);

  function goToChapter(index: number) {
    const trigger = animation.current?.scrollTrigger;
    if (!trigger) {
      document
        .getElementById(`chapter-${index + 1}`)
        ?.scrollIntoView({ behavior: "instant" });
      return;
    }
    window.scrollTo({
      top:
        trigger.start +
        ((trigger.end - trigger.start) * JOURNEY.stops[index]) /
          JOURNEY.duration,
      behavior: "smooth",
    });
  }

  function openPreview(index: number) {
    setPreviewIndex(index);
    preview.current?.showModal();
    if (preview.current) preview.current.scrollTop = 0;
  }

  const previewChapter = chapters[previewIndex];

  return (
    <section
      ref={root}
      className={styles.experience}
      id="experience"
      aria-label="The TLC experience"
    >
      <div ref={viewport} className={styles.viewport} aria-hidden="true" />
      <div className={styles.stage} data-stage>
        {chapters.map((chapter, i) => (
          <div
            key={chapter.name}
            className={`${styles.atmosphere} ${i === 0 ? "" : i % 2 === 0 ? styles.photoLeft : styles.photoRight} ${i > 0 ? styles.nextAtmosphere : ""}`}
            data-atmosphere
            aria-hidden="true"
          >
            <Image
              src={`/tlc/${chapter.atmosphere === "care" ? "care" : "salon"}-atmosphere.webp`}
              alt=""
              fill
              sizes="100vw"
              preload={i === 0}
              loading={i === 0 ? undefined : "eager"}
              fetchPriority={i > 0 ? "low" : undefined}
            />
          </div>
        ))}
        <div className={styles.stageTop} data-stage-top>
          <span>THE BEAUTY OF A BETTER DAY</span>
          <span>THOUGHTFULLY TAKING SHAPE IN INDIA</span>
        </div>
        {chapters.map((chapter, i) => (
          <article
            key={chapter.name}
            id={`chapter-${i + 1}`}
            className={`${styles.panel} ${i === 0 ? styles.heroPanel : styles.storyPanel} ${i > 0 && i % 2 === 0 ? styles.rightPanel : ""} ${chapter.companion ? styles.companionPanel : ""}`}
            data-panel
          >
            <div className={styles.copyLayout}>
              <div className={styles.chapterCopy}>
                <p className={styles.eyebrow}>{chapter.label}</p>
                {i === 0 ? (
                  <h1>{chapter.heading}</h1>
                ) : (
                  <h2>{chapter.heading}</h2>
                )}
                {i === 0 && (
                  <p className={styles.heroWhisper}>
                    For the hands that make
                    <br />
                    people feel their best.
                  </p>
                )}
              </div>
              <div className={styles.support}>
                {i === 0 && (
                  <span className={styles.supportLabel}>
                    YOUR CRAFT. YOUR BUSINESS.
                  </span>
                )}
                <p className={styles.description}>{chapter.description}</p>
                {i === 0 ? (
                  <button
                    onClick={() => goToChapter(1)}
                    className={styles.explore}
                  >
                    Explore experience <span aria-hidden="true">↗</span>
                  </button>
                ) : (
                  <ul className={styles.benefits}>
                    {chapter.details.map((detail) => (
                      <li key={detail}>
                        <span aria-hidden="true">↗</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
                <p className={styles.sceneNote}>{chapter.note}</p>
              </div>
            </div>
            {chapter.companion && (
              <figure className={styles.workspace}>
                <figcaption>
                  <span>
                    <i /> OWNER WORKSPACE
                  </span>
                  <span>{chapter.companion.label}</span>
                </figcaption>
                <Image
                  src={chapter.companion.screen}
                  width={1280}
                  height={820}
                  alt={chapter.companion.alt}
                  sizes="(max-width: 900px) 1px, 42vw"
                  loading="eager"
                  fetchPriority="low"
                />
              </figure>
            )}
            <div className={styles.staticDevice}>
              <Device index={i} />
              <button className={styles.inspect} onClick={() => openPreview(i)}>
                {chapter.role}
                <span>Enlarge screen ↗</span>
              </button>
            </div>
          </article>
        ))}
        <div className={styles.persistentDevice}>
          <div data-device>
            <Device animated />
            <button
              className={styles.inspect}
              data-inspect
              onClick={() => openPreview(active)}
            >
              <span>{chapters[active].role}</span>
              <span>Enlarge screen ↗</span>
            </button>
          </div>
        </div>
        <div className={styles.stageBottom}>
          <nav className={styles.chapters} aria-label="Experience chapters">
            {chapters.map((chapter, i) => (
              <button
                key={chapter.name}
                onClick={() => goToChapter(i)}
                aria-label={`Chapter ${i + 1}: ${chapter.name}`}
                aria-current={active === i ? "step" : undefined}
              >
                <span className={styles.chapterNumber}>0{i + 1}</span>
                <span className={styles.chapterLabel}>{chapter.name}</span>
                <span className={styles.chapterShort} aria-hidden="true">
                  {chapter.shortName}
                </span>
                <i />
              </button>
            ))}
          </nav>
          <span className={styles.sampleLabel}>
            PRODUCT DESIGN PREVIEW · SAMPLE RECORDS
          </span>
          <span className={styles.scrollHint}>
            SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
          </span>
        </div>
      </div>
      <p className={styles.srOnly}>
        {chapters.length} design previews:{" "}
        {chapters.map((chapter) => chapter.title).join(" ")} Scroll to explore,
        or use the chapter buttons to navigate.
      </p>
      <dialog
        ref={preview}
        className={styles.preview}
        aria-labelledby="screen-preview-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) preview.current?.close();
        }}
      >
        <div className={styles.previewHeader}>
          <div>
            <p>THE LOOK CIRCLE / DESIGN PREVIEW</p>
            <h2 id="screen-preview-title">{previewChapter.role}</h2>
          </div>
          <button
            onClick={() => preview.current?.close()}
            aria-label="Close screen preview"
          >
            ✕
          </button>
        </div>
        <div className={styles.previewBody}>
          <p className={styles.previewNotice}>
            Original product screens with illustrative records.
          </p>
          <Image
            src={previewChapter.screen}
            width={780}
            height={1640}
            alt={previewChapter.alt}
            className={styles.previewScreen}
            sizes="(max-width: 480px) 90vw, 390px"
          />
          {previewChapter.companion && (
            <figure>
              <figcaption>{previewChapter.companion.caption}</figcaption>
              <p className={styles.workspaceHint}>
                Scroll sideways to explore the workspace.
              </p>
              <div
                className={styles.previewWorkspace}
                tabIndex={0}
                role="region"
                aria-label={previewChapter.companion.label}
              >
                <Image
                  src={previewChapter.companion.screen}
                  width={1280}
                  height={820}
                  alt={previewChapter.companion.alt}
                  sizes="820px"
                />
              </div>
            </figure>
          )}
        </div>
      </dialog>
    </section>
  );
}
