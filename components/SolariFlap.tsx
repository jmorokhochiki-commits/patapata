"use client";

import React, { useState, useEffect, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789: -".split("");

interface SolariFlapProps {
  targetChar: string;
}

export default function SolariFlap({ targetChar }: SolariFlapProps) {
  const [currentChar, setCurrentChar] = useState(" ");
  const [nextChar, setNextChar] = useState(" ");
  const [animating, setAnimating] = useState(false);
  const targetUpper = targetChar.toUpperCase();

  useEffect(() => {
    if (currentChar !== targetUpper && !animating) {
      flipToNext();
    }
  }, [targetUpper, currentChar, animating]);

  const flipToNext = () => {
    // Include targetChar in the character set if it's not a standard character
    // We insert it right before the space (" ") so that it takes a full cycle to reach it,
    // giving it a nice long flipping animation just like standard characters.
    const chars = CHARS.includes(targetUpper) 
      ? CHARS 
      : [...CHARS.slice(0, 37), targetUpper, ...CHARS.slice(37)];
    
    let currentIndex = chars.indexOf(currentChar);
    if (currentIndex === -1) currentIndex = 0;
    
    let nextIndex = (currentIndex + 1) % chars.length;
    
    setNextChar(chars[nextIndex]);
    setAnimating(true);

    setTimeout(() => {
      setCurrentChar(chars[nextIndex]);
      setAnimating(false);
    }, 100); // match animation duration (0.05s + 0.05s)
  };

  return (
    <div className={`flap-container ${animating ? "flap-animating" : ""}`}>
      {/* Background/Static Next Char (Top) */}
      <div className="flap-half flap-top" style={{ zIndex: 1 }}>
        <span>{nextChar}</span>
      </div>
      
      {/* Background/Static Current Char (Bottom) */}
      <div className="flap-half flap-bottom" style={{ zIndex: 1 }}>
        <span>{currentChar}</span>
      </div>

      {/* Animating Current Char (Flips Down from Top to Middle) */}
      {animating && (
        <div className="flap-half flap-top">
          <span>{currentChar}</span>
        </div>
      )}

      {/* Animating Next Char (Flips Down from Middle to Bottom) */}
      {animating && (
        <div className="flap-half flap-bottom">
          <span>{nextChar}</span>
        </div>
      )}
    </div>
  );
}
