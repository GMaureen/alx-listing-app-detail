import { PropertyProps } from "@/interfaces/index";

export const PROPERTY LISTING SAMPLE: PropertyProps[] = [
  {
    name: "Cozy Apartment",
    rating: 4.5,
    address: { city: "Cape Town", country: "South Africa" },
    image: "/images/apartment.jpg",
    description: "A cozy place in the city center.",
    category: ["WiFi", "Kitchen", "Air Conditioning"],
    price: 120,
    reviews: [
      { name: "Alice", avatar: "/avatars/alice.jpg", rating: 5, comment: "Amazing stay!" },
      { name: "Bob", avatar: "/avatars/bob.jpg", rating: 4, comment: "Very comfortable." },
    ]
  }
];