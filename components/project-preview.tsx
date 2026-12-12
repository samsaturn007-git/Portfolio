"use client";

import { useId, useState } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  ChevronRight,
  CircleDollarSign,
  CloudSun,
  Compass,
  Layers3,
  LocateFixed,
  MapPin,
  Navigation,
  Radio,
  Wallet,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Theme } from "@/lib/portfolio";

const balances = [
  {
    range: "1W",
    endpoint: 13,
    change: "+2.4% this week",
    path: "M0 76 C38 89 47 58 79 60 S121 72 151 48 177 42 201 49 226 35 257 43 282 37 302 22 327 28 352 13",
  },
  {
    range: "1M",
    endpoint: 10,
    change: "+8.2% this month",
    path: "M0 92 C28 89 43 70 66 73 S102 86 127 64 155 62 177 58 211 67 237 42 273 49 294 27 326 38 352 10",
  },
  {
    range: "1Y",
    endpoint: 8,
    change: "+24.6% this year",
    path: "M0 99 C34 108 42 83 73 85 S112 72 145 77 174 56 207 57 233 33 257 42 281 37 302 21 324 16 352 8",
  },
];

function Finance({ interactive }: { interactive: boolean }) {
  const [range, setRange] = useState(1);
  const reduceMotion = useReducedMotion();
  const id = useId();
  const selected = balances[range];
  return (
    <div className="finance-ui">
      <div className="finance-top">
        <span>
          <CircleDollarSign size={16} /> Arthik<b>360</b>
        </span>
        <span className="finance-avatar">SD</span>
      </div>
      <div className="finance-main">
        <div className="finance-heading">
          <div>
            <span>Portfolio balance</span>
            <strong>₹2,48,560</strong>
            <small aria-live={interactive ? "polite" : undefined}>
              <ArrowUpRight size={11} /> {selected.change}
            </small>
          </div>
          <div
            className="finance-ranges"
            role={interactive ? "group" : undefined}
            aria-label={interactive ? "Chart range" : undefined}
          >
            {balances.map(({ range: label }, index) =>
              interactive ? (
                <button
                  type="button"
                  key={label}
                  aria-pressed={range === index}
                  onClick={() => setRange(index)}
                >
                  {label}
                </button>
              ) : (
                <span className={range === index ? "selected" : ""} key={label}>
                  {label}
                </span>
              ),
            )}
          </div>
        </div>
        <svg
          className="finance-chart"
          viewBox="0 0 352 108"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="#6f5bdd" stopOpacity=".24" />
              <stop offset="1" stopColor="#6f5bdd" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <path
            d="M0 22H352M0 48H352M0 74H352M0 100H352"
            stroke="#dfd9f2"
            strokeDasharray="4 5"
            fill="none"
          />
          <motion.path
            initial={false}
            animate={{ d: selected.path + " L352 108H0Z" }}
            transition={{ duration: reduceMotion ? 0 : 0.32 }}
            fill={`url(#${id})`}
          />
          <motion.path
            initial={interactive && !reduceMotion ? { pathLength: 0 } : false}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            animate={{ d: selected.path }}
            transition={{ duration: reduceMotion ? 0 : 0.32 }}
            stroke="#7459d5"
            strokeWidth="2.6"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          <motion.circle
            cx="349"
            r="3"
            fill="#7459d5"
            initial={false}
            animate={{ cy: selected.endpoint }}
            transition={{ duration: reduceMotion ? 0 : 0.32 }}
          />
        </svg>
        <div className="finance-axis">
          <span>{["7 DAYS AGO", "1 MONTH AGO", "1 YEAR AGO"][range]}</span>
          <span>NOW</span>
        </div>
        <div className="finance-tiles">
          <div>
            <ArrowDownLeft size={14} />
            <span>
              Expenses<strong>₹18,420</strong>
            </span>
          </div>
          <div>
            <Wallet size={14} />
            <span>
              Investments<strong>₹96,500</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const layers = [
  {
    name: "Route",
    icon: Navigation,
    info: "Fastest route",
    status: "18 min",
    detail: "Via Eastern Express Highway",
    points: [[158, 94]],
  },
  {
    name: "Air quality",
    icon: CloudSun,
    info: "Air quality",
    status: "68 AQI",
    detail: "Moderate · Central Mumbai",
    points: [
      [62, 58],
      [154, 90],
      [218, 58],
    ],
  },
  {
    name: "Alerts",
    icon: Bell,
    info: "Traffic advisory",
    status: "1 nearby",
    detail: "Roadwork near the junction",
    points: [[181, 65]],
  },
];

function MapGraphic({
  mode,
  pins,
  onSelect,
}: {
  mode: string;
  onSelect?: (name: string) => void;
  pins?: {
    name: string;
    x: number;
    y: number;
    color: string;
    active: boolean;
  }[];
}) {
  const id = useId();
  const layer = layers.find((item) => item.name === mode);
  return (
    <svg
      className="map-graphic"
      viewBox="0 0 280 185"
      preserveAspectRatio={mode === "city" ? "none" : "xMidYMid slice"}
      aria-hidden={!onSelect}
    >
      <defs>
        <pattern
          id={id}
          width="27"
          height="24"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(18)"
        >
          <path
            d="M0 0H27M0 12H27M0 0V24M15 0V24"
            fill="none"
            stroke="#354344"
            strokeWidth=".65"
          />
        </pattern>
      </defs>
      <path fill="#253433" d="M0 0h280v185H0z" />
      <path fill={`url(#${id})`} d="M0 0h280v185H0z" />
      <path
        fill="#1b2b2c"
        d="M250 0h30v185h-43l-8-32 25-38-16-39zM0 138l18-9 19 22 13 34H0z"
      />
      <path
        d="M-10 106 50 92l33-33 70 4 29-27 108 9M20-8l31 42 36 28 22 51 34 19 22 65M284 124l-49 7-47-37-43 8-36 12-73 11-42 31M65 188l10-49 34-25 32-61 3-58M183 184l8-44-3-46 22-29 28-23 10-53"
        stroke="#50605a"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M-10 106 50 92l33-33 70 4 29-27 108 9M20-8l31 42 36 28 22 51 34 19 22 65M284 124l-49 7-47-37-43 8-36 12-73 11-42 31M65 188l10-49 34-25 32-61 3-58M183 184l8-44-3-46 22-29 28-23 10-53"
        stroke="#89978a"
        strokeOpacity=".64"
        strokeWidth=".8"
        fill="none"
      />
      {mode === "Route" && (
        <>
          <path
            d="M45 112 72 105 83 92 106 92 122 107 145 102 158 94"
            stroke="#101c17"
            strokeWidth="8"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M45 112 72 105 83 92 106 92 122 107 145 102 158 94"
            stroke="#d2f47b"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle
            cx="45"
            cy="112"
            r="5"
            fill="#d2f47b"
            stroke="#243226"
            strokeWidth="2"
          />
        </>
      )}
      {layer?.points.map(([x, y]) => (
        <g key={x}>
          <circle
            cx={x}
            cy={y}
            r="13"
            fill={mode === "Alerts" ? "#ffb374" : "#dcf58b"}
            opacity=".24"
          />
          <circle
            cx={x}
            cy={y}
            r="5.5"
            fill={mode === "Alerts" ? "#ffb374" : "#dcf58b"}
            stroke="#1b2724"
            strokeWidth="2"
          />
        </g>
      ))}
      {pins?.map(({ name, x, y, color, active }) => (
        <g
          key={x}
          className="sensor"
          role={onSelect ? "button" : undefined}
          tabIndex={onSelect ? 0 : undefined}
          aria-label={name}
          aria-pressed={active}
          onClick={() => onSelect?.(name)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect?.(name);
            }
          }}
        >
          <circle cx={x} cy={y} r="23" fill="transparent" />
          <circle
            cx={x}
            cy={y}
            r={active ? 18 : 10}
            fill={color}
            opacity={active ? ".25" : ".14"}
          />
          <circle
            cx={x}
            cy={y}
            r={active ? 7 : 5}
            fill={color}
            stroke={active ? "#edf3e9" : "#212c28"}
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  );
}

function Mobile({ interactive }: { interactive: boolean }) {
  const [layer, setLayer] = useState(0);
  const selected = layers[layer];
  const reduced = useReducedMotion();
  const [direction, setDirection] = useState(1);
  function change(next: number) {
    setDirection(next > layer ? 1 : -1);
    setLayer(Math.min(layers.length - 1, Math.max(0, next)));
  }
  return (
    <div className="phone-ui">
      <div className="phone-time">
        <span>9:41</span>
        <i />
        <span>● ▰</span>
      </div>
      <div className="phone-heading">
        <span className="phone-logo">
          <LocateFixed size={15} /> Smart X
        </span>
        <Compass size={15} />
      </div>
      <motion.div
        key={selected.name}
        className="phone-screen"
        drag={interactive ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.26}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 38)
            change(layer - Math.sign(info.offset.x));
        }}
        initial={reduced ? false : { x: direction * 30, opacity: 0.5 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.22 }}
      >
        <div className="phone-map">
          <MapGraphic mode={selected.name} />
          <span className="map-location">
            <MapPin size={9} /> Mumbai
          </span>
        </div>
        <div
          className="phone-summary"
          aria-live={interactive ? "polite" : undefined}
        >
          <span>{selected.info}</span>
          <strong>{selected.status}</strong>
          <small>{selected.detail}</small>
        </div>
      </motion.div>
      <div
        className="phone-tabs"
        role={interactive ? "group" : undefined}
        aria-label={interactive ? "Map layers" : undefined}
      >
        {layers.map(({ name, icon: Icon }, index) =>
          interactive ? (
            <button
              type="button"
              key={name}
              aria-pressed={layer === index}
              onClick={() => change(index)}
            >
              <Icon size={13} />
              {name}
            </button>
          ) : (
            <span className={layer === index ? "selected" : ""} key={name}>
              <Icon size={13} />
              {name}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

const events = [
  {
    name: "Air quality reading",
    area: "Central district",
    status: "Monitor",
    color: "#c2eb85",
    x: 72,
    y: 73,
  },
  {
    name: "Traffic congestion",
    area: "Eastern corridor",
    status: "Attention",
    color: "#f6ad7c",
    x: 190,
    y: 102,
  },
  {
    name: "Sensor heartbeat",
    area: "North district",
    status: "Monitor",
    color: "#c2eb85",
    x: 149,
    y: 48,
  },
] as const;

function City({ interactive }: { interactive: boolean }) {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<string>(events[0].name);
  const visible = events.filter(
    (event) => filter === "All" || event.status === filter,
  );
  const selection =
    visible.find((event) => event.name === active) ?? visible[0];
  return (
    <div className="city-ui">
      <div className="city-top">
        <span>
          <Layers3 size={14} /> Urban Operations
        </span>
        <span>
          <i /> Simulation
        </span>
      </div>
      <div className="city-grid">
        <div className="city-map">
          <MapGraphic
            mode="city"
            onSelect={interactive ? setActive : undefined}
            pins={visible.map((event) => ({
              ...event,
              active: event === selection,
            }))}
          />
          <span>
            <Radio size={12} /> {selection.area}
          </span>
        </div>
        <div className="city-feed">
          <div className="city-feed-title">
            <Activity size={14} /> Event queue
          </div>
          <div
            className="city-filters"
            role={interactive ? "group" : undefined}
            aria-label={interactive ? "Event status" : undefined}
          >
            {["All", "Monitor", "Attention"].map((item) =>
              interactive ? (
                <button
                  type="button"
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ) : (
                <span className={filter === item ? "selected" : ""} key={item}>
                  {item}
                </span>
              ),
            )}
          </div>
          <div className="city-events">
            {interactive && (
              <span className="sr-only" role="status">
                {visible.length} {visible.length === 1 ? "event" : "events"}
              </span>
            )}
            {visible.map((event) => {
              const detail = (
                <>
                  <i style={{ background: event.color }} />
                  <span>
                    {event.name}
                    <small>{event.area}</small>
                  </span>
                  <ChevronRight size={12} />
                </>
              );
              return interactive ? (
                <button
                  type="button"
                  key={event.name}
                  aria-pressed={event === selection}
                  onClick={() => setActive(event.name)}
                >
                  {detail}
                </button>
              ) : (
                <div
                  className={event === selection ? "selected" : ""}
                  key={event.name}
                >
                  {detail}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({
  theme,
  interactive = false,
}: {
  theme: Theme;
  interactive?: boolean;
}) {
  return (
    <div
      className={`project-art art-${theme}${interactive ? " interactive-art" : ""}`}
      aria-hidden={interactive ? undefined : true}
    >
      {interactive && (
        <span className="art-index mono">INTERACTIVE PROTOTYPE</span>
      )}
      {theme === "finance" && <Finance interactive={interactive} />}
      {theme === "mobile" && <Mobile interactive={interactive} />}
      {theme === "city" && <City interactive={interactive} />}
    </div>
  );
}
