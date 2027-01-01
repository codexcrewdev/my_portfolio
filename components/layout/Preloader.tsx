
"use client";

import "./Preloader.css";

// Runs before the preloader is parsed, so repeat loads in a visit never flash the preloader.
const SHOW_ONCE_SCRIPT = `try{if(sessionStorage.getItem("preloader-seen"))document.documentElement.dataset.preloaderSeen="";else sessionStorage.setItem("preloader-seen","1")}catch(e){}`;

export default function Preloader() {
  return (
    <>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SHOW_ONCE_SCRIPT }}
      />
      <div className="preloader">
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
    </>
  );
}
