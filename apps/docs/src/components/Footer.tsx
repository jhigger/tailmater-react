import * as React from "react";

function CreditLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      className="text-primary underline underline-offset-4"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="p-4 md:py-6 mb-24 md:mb-0 flex flex-col md:flex-row flex-wrap justify-center gap-x-3 text-center">
      <p>
        UI Design by <CreditLink href="https://m3.material.io/">Google Material Design</CreditLink>
      </p>
      <p>
        Development by <CreditLink href="https://jhigger.vercel.app/">Jhigger</CreditLink>
      </p>
      <p>
        Based on <CreditLink href="https://github.com/aribudin/tailmater">Tailmater</CreditLink> by{" "}
        <CreditLink href="https://twitter.com/ari_budin">Ari Budin</CreditLink>
      </p>
    </footer>
  );
}
