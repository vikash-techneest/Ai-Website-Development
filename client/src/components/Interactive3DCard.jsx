import { useState } from 'react';

export function Interactive3DCard({
  children,
  className = '',
  restingRotateX = 4,
  restingRotateY = -7,
  maxTilt = 9,
}) {
  const [tilt, setTilt] = useState({
    rx: restingRotateX,
    ry: restingRotateY,
    active: false,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * maxTilt * 2,
      ry: x * maxTilt * 2,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      rx: restingRotateX,
      ry: restingRotateY,
      active: false,
    });
  };

  return (
    <div
      className={`relative [perspective:1200px] ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="w-full transition-transform duration-300 ease-out [transform-style:preserve-3d] will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)${
            tilt.active ? ' scale3d(1.015, 1.015, 1.015)' : ''
          }`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
