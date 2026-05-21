"use client";

import React from "react";
import SolariFlap from "./SolariFlap";

interface CalendarEvent {
  id: string;
  time: string;
  title: string;
}

interface SolariBoardProps {
  events: CalendarEvent[];
}

const TITLE_LENGTH = 15;

export default function SolariBoard({ events }: SolariBoardProps) {
  return (
    <div className="solari-board">
      {events.map((event) => {
        const timeChars = event.time.padEnd(5, " ").split("");
        const titleChars = event.title.substring(0, TITLE_LENGTH).padEnd(TITLE_LENGTH, " ").split("");

        return (
          <div key={event.id} className="solari-row">
            <div className="solari-time">
              {timeChars.map((char, i) => (
                <SolariFlap key={`time-${i}`} targetChar={char} />
              ))}
            </div>
            <div className="solari-title">
              {titleChars.map((char, i) => (
                <SolariFlap key={`title-${i}`} targetChar={char} />
              ))}
            </div>
          </div>
        );
      })}
      {events.length === 0 && (
        <div className="solari-row">
          <div className="solari-title">
            {"NO EVENTS TODAY".padEnd(TITLE_LENGTH + 5, " ").split("").map((char, i) => (
              <SolariFlap key={`no-event-${i}`} targetChar={char} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
