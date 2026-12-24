"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/components/ui/ThemeProvider";

/**
 * Seamless animated flight-path divider replacing the hard horizontal line above the Footer.
 * A sleek aeroplane glides smoothly along a curved global connection path passing through
 * glowing people nodes — zero background break or border seam in both Dark & Light modes.
 */

// Exact C1-continuous dual-cubic Bezier curve across viewBox="0 0 1200 104"
const FLIGHT_PATH =
  "M -40 56 C 200 14, 380 92, 600 52 C 820 12, 1000 90, 1240 48";

// Mathematically verified points sitting directly on FLIGHT_PATH
const PEOPLE_NODES = [
  { id: "west", x: 194.2, y: 45.8, group: false, accent: "teal", delay: "1.5s" },
  { id: "mid-west", x: 422.4, y: 63.1, group: true, accent: "teal", delay: "3.7s" },
  { id: "hq-hub", x: 600.0, y: 52.0, group: true, accent: "lime", delay: "5.4s" },
  { id: "mid-east", x: 802.2, y: 42.1, group: false, accent: "teal", delay: "7.2s" },
  { id: "east", x: 1050.3, y: 60.3, group: true, accent: "teal", delay: "9.4s" },
] as const;

export function FlightConnectionDivider() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isLight = mounted && theme === "light";

  // Harmonized palette: zero background fill so both sides blend 100% seamlessly
  const routeStroke = isLight ? "#0799A5" : "#22D3EE";
  const routeSoft = isLight ? "#0F2442" : "#38BDF8";
  const nodeFill = isLight ? "#FFFFFF" : "#071429";
  const nodeIcon = isLight ? "#0F2442" : "#E2F4FF";
  const limeAccent = isLight ? "#4E8F00" : "#70C900";
  const planePrimary = isLight ? "#0F2442" : "#E0F7FF";
  const planeAccent = isLight ? "#0799A5" : "#22D3EE";

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden select-none pointer-events-none py-1 sm:py-2"
    >
      <svg
        viewBox="0 0 1200 104"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-[76px] sm:h-[96px] block overflow-visible"
      >
        <defs>
          {/* Smooth horizontal fade at far left & right edges */}
          <linearGradient id="flight-route-fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={routeStroke} stopOpacity="0" />
            <stop offset="10%" stopColor={routeStroke} stopOpacity={isLight ? "0.42" : "0.48"} />
            <stop offset="50%" stopColor={routeSoft} stopOpacity={isLight ? "0.52" : "0.62"} />
            <stop offset="90%" stopColor={routeStroke} stopOpacity={isLight ? "0.42" : "0.48"} />
            <stop offset="100%" stopColor={routeStroke} stopOpacity="0" />
          </linearGradient>

          {/* Subtle luminous glow for aeroplane & active contrail */}
          <filter id="plane-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation={isLight ? "2" : "3.2"} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft node drop-shadow in light mode / cyan aura in dark mode */}
          <filter id="node-aura" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation={isLight ? "3.5" : "4"}
              floodColor={isLight ? "#0F2442" : "#22D3EE"}
              floodOpacity={isLight ? "0.14" : "0.3"}
            />
          </filter>

          {/* Contrail fade gradient behind the moving aeroplane */}
          <linearGradient id="contrail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={planeAccent} stopOpacity="0" />
            <stop offset="100%" stopColor={planeAccent} stopOpacity={isLight ? "0.7" : "0.95"} />
          </linearGradient>
        </defs>

        {/* Faint ambient under-ribbon tracing the curved flight connection */}
        <path
          d={FLIGHT_PATH}
          fill="none"
          stroke="url(#flight-route-fade)"
          strokeWidth={isLight ? "1.1" : "1.2"}
          opacity={isLight ? "0.28" : "0.22"}
        />

        {/* Delicate dashed global flight trajectory */}
        <path
          id="reboot-flight-route"
          d={FLIGHT_PATH}
          fill="none"
          stroke="url(#flight-route-fade)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="5 9"
        >
          {!reducedMotion && (
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-56"
              dur="3.6s"
              repeatCount="indefinite"
            />
          )}
        </path>

        {/* Glowing People Connection Nodes positioned directly on the flight curve */}
        {PEOPLE_NODES.map((node) => {
          const strokeColor = node.accent === "lime" ? limeAccent : routeStroke;
          const r = node.accent === "lime" ? 15.5 : 13.5;

          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              {/* Expanding pulse ripple timed as the aeroplane connects each hub */}
              {!reducedMotion && (
                <circle
                  r={r}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  opacity="0"
                >
                  <animate
                    attributeName="r"
                    values={`${r};${r + 14};${r + 14}`}
                    keyTimes="0;0.24;1"
                    dur="11s"
                    begin={node.delay}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.65;0;0"
                    keyTimes="0;0.24;1"
                    dur="11s"
                    begin={node.delay}
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Circular Node Badge */}
              <circle
                r={r}
                fill={nodeFill}
                stroke={strokeColor}
                strokeWidth={node.accent === "lime" ? "1.75" : "1.35"}
                filter="url(#node-aura)"
              />

              {/* Crisp People / Person Silhouette Icon inside node */}
              {node.group ? (
                /* Connected People (2-person icon) */
                <g fill="none" stroke={nodeIcon} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {/* Primary person */}
                  <circle cx="-2.2" cy="-3.2" r="2.6" />
                  <path d="M -7.4 5.6 C -7.4 2.4 -5.2 0.8 -2.2 0.8 C 0.8 0.8 3 2.4 3 5.6" />
                  {/* Connected secondary person */}
                  <circle cx="4.3" cy="-2.2" r="2" stroke={strokeColor} />
                  <path d="M 3.4 1.3 C 5.7 1.5 7.4 3 7.4 5.5" stroke={strokeColor} />
                </g>
              ) : (
                /* Single Person Connection Node */
                <g fill="none" stroke={nodeIcon} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="0" cy="-3.2" r="2.8" />
                  <path d="M -5.4 5.6 C -5.4 2.4 -3.1 0.8 0 0.8 C 3.1 0.8 5.4 2.4 5.4 5.6" />
                </g>
              )}
            </g>
          );
        })}

        {/* Sleek Animated Aeroplane Gliding Along the Flight Route */}
        <g
          filter="url(#plane-glow)"
          transform={reducedMotion ? "translate(680, 38) rotate(-10)" : undefined}
        >
          {/* Smooth luminous contrail wake trailing directly behind the tail */}
          <line
            x1="-52"
            y1="0"
            x2="-11"
            y2="0"
            stroke="url(#contrail-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="-34"
            y1="-3.5"
            x2="-10"
            y2="-2"
            stroke="url(#contrail-grad)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.6"
          />
          <line
            x1="-34"
            y1="3.5"
            x2="-10"
            y2="2"
            stroke="url(#contrail-grad)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Modern Swept-Wing Aeroplane Silhouette pointing cleanly along +X axis */}
          <path
            d="M 15 0
               C 15 -1.4 11.8 -2.3 7.4 -2.3
               L 2.2 -2.3
               L -4.6 -13.2
               L -7.8 -13.2
               L -4.2 -2.3
               L -10.5 -2.1
               L -13.6 -6.2
               L -15.8 -6.2
               L -13.8 -1.2
               L -14.8 0
               L -13.8 1.2
               L -15.8 6.2
               L -13.6 6.2
               L -10.5 2.1
               L -4.2 2.3
               L -7.8 13.2
               L -4.6 13.2
               L 2.2 2.3
               L 7.4 2.3
               C 11.8 2.3 15 1.4 15 0 Z"
            fill={planePrimary}
            stroke={planeAccent}
            strokeWidth="0.7"
            strokeLinejoin="round"
          />

          {/* Subtle glowing nose beacon */}
          <circle cx="13.2" cy="0" r="1.4" fill={limeAccent} />

          {!reducedMotion && (
            <>
              <animateMotion
                dur="11s"
                repeatCount="indefinite"
                rotate="auto"
                calcMode="linear"
              >
                <mpath href="#reboot-flight-route" />
              </animateMotion>
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.06;0.94;1"
                dur="11s"
                repeatCount="indefinite"
              />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
