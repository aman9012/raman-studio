import type { Testimonial } from "@/types/testimonial";

// Drop client photos into public/images/testimonials/ using these names,
// or edit the `image` paths below to match whatever you upload.
const testimonialsData: Testimonial[] = [
  {
    id: "t01",
    name: "Ananya & Rohan",
    role: "Wedding, Udaipur",
    quote:
      "Every frame felt like it understood the day before we did. Months later, the album still makes us cry the good kind of tears.",
    rating: 5,
    image: "/images/testimonials/testimonial-01.jpg",
  },
  {
    id: "t02",
    name: "Priya Malhotra",
    role: "Brand Campaign, Delhi",
    quote:
      "We've worked with a lot of studios for our product line. None of them made our packaging look this good until now.",
    rating: 5,
    image: "/images/testimonials/testimonial-02.jpg",
  },
  {
    id: "t03",
    name: "Karan & Simran",
    role: "Wedding, Lake Como",
    quote:
      "Calm, unobtrusive, and somehow everywhere at once. We forgot the camera was there — the photos remember everything we didn't.",
    rating: 5,
    image: "/images/testimonials/testimonial-03.jpg",
  },
  {
    id: "t04",
    name: "Studio Verve",
    role: "Commercial Shoot",
    quote:
      "Tight turnaround, zero hand-holding needed. Sent the brief, got back a campaign that looked more expensive than it was.",
    rating: 5,
    image: "/images/testimonials/testimonial-04.jpg",
  },
  {
    id: "t05",
    name: "Meera Nair",
    role: "Corporate Event, Mumbai",
    quote:
      "Two hundred guests, a packed agenda, and not a single awkward candid in the whole gallery. Genuinely impressive.",
    rating: 5,
    image: "/images/testimonials/testimonial-05.jpg",
  },
];

export default testimonialsData;
