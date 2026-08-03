import React from "react";

export default function CopyIcon({ size = 28, color = "#2f9b6d" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="group cursor-pointer overflow-visible"
    >
      {/* Back Page */}
      <g
        className="
          transition-all
          duration-300
          ease-out
          group-hover:-translate-x-1
          group-hover:-translate-y-1
          opacity-80
          group-hover:opacity-100
        "
      >
        <rect
          x="5"
          y="4"
          width="11"
          height="14"
          rx="2"
          stroke={color}
          strokeWidth="1.7"
          fill="white"
        />
      </g>

      {/* Front Page */}
      <g
        className="
          transition-all
          duration-300
          ease-out
          group-hover:translate-x-1
          group-hover:-translate-y-1
        "
      >
        <rect
          x="8"
          y="7"
          width="11"
          height="14"
          rx="2"
          stroke={color}
          strokeWidth="1.8"
          fill="white"
        />

        <line
          x1="10.5"
          y1="11"
          x2="16.5"
          y2="11"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        <line
          x1="10.5"
          y1="14"
          x2="16.5"
          y2="14"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        <line
          x1="10.5"
          y1="17"
          x2="14.5"
          y2="17"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}