
"use client";

import * as React from "react";

export function PeekBlob({
  style,
}: {
  style?: React.CSSProperties;
}) {
  const [hidden, setHidden] = React.useState(false);
  const [position, setPosition] = React.useState(0);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPosition(
          ((e.clientX - rect.left) / rect.width - 0.5) * 35
        );
      }}
      onClick={() => {
        setHidden(true);
        setTimeout(() => setHidden(false), 900);
      }}
      style={{
        ...style,
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: 170,
          height: 150,
          borderRadius: "50% 50% 35% 35%",
          background: "#3bffa7",
          position: "absolute",
          bottom: hidden ? -180 : -75,
          left: "calc(50% - 85px)",
          transform: `translateX(${position}px)`,
          transition: "bottom .45s, transform .2s",
          boxShadow: "0 0 65px #3bffa766",
          display: "flex",
          justifyContent: "center",
          gap: 35,
          paddingTop: 35,
        }}
      >
        <span style={{
          width: 13,
          height: 20,
          borderRadius: "50%",
          background: "#252996",
        }} />
        <span style={{
          width: 13,
          height: 20,
          borderRadius: "50%",
          background: "#252996",
        }} />
      </div>
    </div>
  );
}
