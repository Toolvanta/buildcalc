import type { SiteConfig } from "#shared/seo";

// Project #18 · Home, Building & Farm · local: http://localhost:4187
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Construction Calculator",
  tagline: "Free Construction Calculator tools that run in your browser",
  description: "Construction Calculator for home builders, contractors and plot owners: Land unit converter, Construction cost estimator, Brick quantity calculator, Cement and sand calculator, Steel (sariya) weight calculator, Staircase calculator, Roof slab concrete calculator, Plot sketch maker, Boring/borewell cost estimator, Plaster thickness calculator, Marble/granite cost calculator, Column and beam concrete calculator, Boundary wall cost calculator, House construction timeline planner, Labour cost estimator. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-buildcalc.netlify.app",
  theme: { accent: "#e07bea" },
  tools: [
    {
      slug: "",
      name: "Land unit converter",
      h1: "Land Unit Converter – Marla, Kanal, Acre & Sq Ft",
      description: "Convert marla, kanal, murabba, acre, sq ft, sq yard, sq m and hectare, with a choice of 225 or 272.25 sq ft per marla. Free and runs in your browser.",
      related: ["construction-cost-estimator","plot-sketch-maker","boundary-wall-cost-calculator"],
      lastModified: "2026-12-09",
      ready: true,
    },
    { slug: "construction-cost-estimator", name: "Construction cost estimator", description: "Construction cost estimator — Per sq ft by city. Free, private and works in your browser; nothing is uploaded." },
    { slug: "brick-quantity-calculator", name: "Brick quantity calculator", description: "Brick quantity calculator — Bricks per wall size. Free, private and works in your browser; nothing is uploaded." },
    { slug: "cement-and-sand-calculator", name: "Cement and sand calculator", description: "Cement and sand calculator — For slab, plaster and walls. Free, private and works in your browser; nothing is uploaded." },
    { slug: "steel-sariya-weight-calculator", name: "Steel (sariya) weight calculator", description: "Steel (sariya) weight calculator — By diameter and length. Free, private and works in your browser; nothing is uploaded." },
    { slug: "staircase-calculator", name: "Staircase calculator", description: "Staircase calculator — Steps, rise and run. Free, private and works in your browser; nothing is uploaded." },
    { slug: "roof-slab-concrete-calculator", name: "Roof slab concrete calculator", description: "Roof slab concrete calculator — Concrete volume per slab. Free, private and works in your browser; nothing is uploaded." },
    { slug: "plot-sketch-maker", name: "Plot sketch maker", description: "Plot sketch maker — Draw a plot with dimensions. Free, private and works in your browser; nothing is uploaded." },
    { slug: "boring-borewell-cost-estimator", name: "Boring/borewell cost estimator", description: "Boring/borewell cost estimator — By depth. Free, private and works in your browser; nothing is uploaded." },
    { slug: "plaster-thickness-calculator", name: "Plaster thickness calculator", description: "Plaster thickness calculator — Material per area. Free, private and works in your browser; nothing is uploaded." },
    { slug: "marble-granite-cost-calculator", name: "Marble/granite cost calculator", description: "Marble/granite cost calculator — Per sq ft with labour. Free, private and works in your browser; nothing is uploaded." },
    { slug: "column-and-beam-concrete-calculator", name: "Column and beam concrete calculator", description: "Column and beam concrete calculator — Concrete and steel per column/beam. Free, private and works in your browser; nothing is uploaded." },
    { slug: "boundary-wall-cost-calculator", name: "Boundary wall cost calculator", description: "Boundary wall cost calculator — Bricks, cement and labour per foot. Free, private and works in your browser; nothing is uploaded." },
    { slug: "house-construction-timeline-planner", name: "House construction timeline planner", description: "House construction timeline planner — Stages from foundation to finishing. Free, private and works in your browser; nothing is uploaded." },
    { slug: "labour-cost-estimator", name: "Labour cost estimator", description: "Labour cost estimator — Mason and labour days per job. Free, private and works in your browser; nothing is uploaded." },
  ],
};
