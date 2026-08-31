import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
// @ts-ignore
import WAVES from 'vanta/src/vanta.waves';

const VantaWaves: React.FC<{
  className?: string;
  children?: React.ReactNode;
  color?: number;
  shininess?: number;
  waveHeight?: number;
  waveSpeed?: number;
  zoom?: number;
}> = ({
  className = '',
  children,
  color = 0x0a1a3a,
  shininess = 91,
  waveHeight = 9.5,
  waveSpeed = 1.05,
  zoom = 0.82,
}) => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    if (!vantaRef.current) return;

    try {
      vantaEffect.current = WAVES({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: color,
        shininess: shininess,
        waveHeight: waveHeight,
        waveSpeed: waveSpeed,
        zoom: zoom,
      });
    } catch (e) {
    }

    return () => {
      if (vantaEffect.current) {
        try {
          vantaEffect.current.destroy();
        } catch (e) {
          // ignore cleanup errors
        }
      }
    };
  }, [color, shininess, waveHeight, waveSpeed, zoom]);

  return (
    <div ref={vantaRef} className={`relative ${className}`}>
      {/* Content always renders on top of the animation */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default VantaWaves;
