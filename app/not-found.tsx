"use client";

import Error from "next/error";

/** Root fallback when no locale layout is available. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <Error statusCode={404} />
      </body>
    </html>
  );
}
