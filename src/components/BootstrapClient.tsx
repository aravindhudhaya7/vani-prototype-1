"use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js").catch(() => {
      // Bootstrap bundle loaded only in the browser
    });
  }, []);

  return null;
}
