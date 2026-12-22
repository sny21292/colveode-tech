import { site } from "@/data/site";

export const values = [
  { title: "Care about the outcome", text: "We measure a project by what it does for your business after launch, not by the features list on day one." },
  { title: "Say the honest thing", text: "If a technology isn’t right for your problem, we’ll tell you, even when it means a smaller project for us." },
  { title: "Build to be maintained", text: "Clean code, mainstream tools and clear handover. You should be able to find anyone to work on what we build." },
  { title: "Stay after the launch", text: "Most of our clients keep working with us for years. Support and iteration are part of the job, not an upsell." },
];

export const stats = [
  { value: site.figures.projects, suffix: "+", label: "Projects shipped", desc: "From marketing websites to complex web applications." },
  { value: site.figures.clients, label: "Clients", desc: "Across finance, healthcare, e-commerce, logistics and more." },
  { value: site.figures.yearsExperience, suffix: "+", label: "Years of combined experience", desc: "Designing, building and supporting digital products." },
];

export const approach = [
  { title: "Focused team", text: "A small, experienced team that works closely together." },
  { title: "Quality over volume", text: "We take on fewer projects so we can do them properly." },
  { title: "Long-term thinking", text: "We build for what you need today and where you want to be tomorrow." },
  { title: "Clients everywhere", text: "Local to the Himalayas, working with businesses around the world." },
];

/**
 * Real photographs of Mandi district from Wikimedia Commons. All are CC BY-SA, which
 * requires the credit shown with each picture (author, licence, link to the source).
 */
export const photos = {
  town: {
    src: "/about/mandi-town.webp",
    width: 2000,
    height: 1399,
    alt: "Mandi town seen from a hillside, the Beas river running through the valley",
    caption: "Mandi, on the Beas",
    author: "Harvinder Chandigarh",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mandi_town_,Himachal_Pardesh.jpg",
  },
  lake: {
    src: "/about/prashar-lake.webp",
    width: 2000,
    height: 1328,
    alt: "A snow-covered hut near Prashar lake with Himalayan ranges behind",
    caption: "Near Prashar lake, Mandi district",
    author: "Biswajit Majumdar",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Beauti_of_Himalaya,Prashar_lake,Himachal_Pradesh_-_panoramio.jpg",
  },
  bridge: {
    src: "/about/victoria-bridge.webp",
    width: 2000,
    height: 1500,
    alt: "The stone gate of Victoria Bridge, a suspension bridge over the Beas in Mandi",
    caption: "Victoria Bridge, Mandi",
    author: "Ktoya",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Ktoya,_Victoria_Bridge_in_Mandi_67.jpg",
  },
};
