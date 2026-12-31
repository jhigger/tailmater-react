import * as React from "react";

export const images = `${import.meta.env.BASE_URL}src/img`;

export const landscapes = [
  { title: "Misty hills", year: 2025, colors: ["#fcd5ce", "#f08080", "#6d597a", "#355070"] },
  { title: "Pine forest", year: 2024, colors: ["#d8f3dc", "#fefae0", "#52b788", "#1b4332"] },
  { title: "Red desert", year: 2024, colors: ["#ffe8d6", "#fff3b0", "#e07a5f", "#9e2a2b"] },
  { title: "Winter night", year: 2023, colors: ["#1d3557", "#f1faee", "#457b9d", "#0b132b"] },
  { title: "Lavender field", year: 2023, colors: ["#e0c3fc", "#ffd6a5", "#9d4edd", "#3c096c"] },
  { title: "Quiet lake", year: 2022, colors: ["#caf0f8", "#ffb703", "#0096c7", "#03045e"] },
  { title: "Golden coast", year: 2021, colors: ["#ffcb69", "#fff1d0", "#dd6e42", "#4f6d7a"] },
  { title: "Green valley", year: 2020, colors: ["#d9ed92", "#fefae0", "#76c893", "#184e77"] },
];

/** A drawn landscape: the sky, the sun and two rows of hills. */
export function getPicture([sky, sun, back, front]: string[]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><path fill="${sky}" d="M0 0h400v300H0z"/><circle cx="215" cy="105" r="38" fill="${sun}"/><path fill="${back}" d="M0 210 90 120l70 65 65-50 95 80 80-60v145H0z"/><path fill="${front}" d="M0 250q100-70 200-20t200-25v95H0z"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function ControlLabel(props: React.ComponentProps<"label">) {
  return <label className="flex min-h-12 cursor-pointer items-center gap-3 px-1" {...props} />;
}
