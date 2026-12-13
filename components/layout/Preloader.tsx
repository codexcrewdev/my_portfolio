
"use client";

import { useEffect, useState } from "react";
import "./Preloader.css";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1600);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader ${exiting ? "preloader-exit" : ""}`}>
      <div className="preloader-content">
        <div className="preloader-brand">
          SRIVATSA<span>.</span>
        </div>

        <div className="preloader-bottom">
          <span className="preloader-caption">
            CRAFTING DIGITAL EXPERIENCES
          </span>

          <div className="preloader-progress">
            <div className="preloader-progress-fill" />
          </div>

          <span className="preloader-year">© 2026</span>
        </div>
      </div>
    </div>
  );
}
