import { Heart, Users, ShieldCheck, TreePine } from "lucide-react";
import type { ImpactPoint, SectionIntro, TeamMember, ActivityItem, CollaborationTimelineNode } from "../types/content";

export const collaborationIntro: SectionIntro = {
  label: "Official Collaboration",
  heading: "Together for Better Healthcare",
  description:
    "Bloom '26 is proud to officially collaborate with the Rotaract Club to strengthen our collective impact in supporting rural healthcare across Sri Lanka. Through this collaboration, both organizations bring together their passion for service, community engagement, and sustainable social impact.",
};

export const aboutRotaract = {
  title: "Rotaract Club of Colombo Mid Town",
  description:
    "Celebrating 46 years of unwavering dedication and excellence, the Rotaract Club of Colombo Mid Town stands as a distinguished beacon of service and leadership. Chartered on November 15th, 1980, it is proudly recognized as the third oldest Rotaract club in Sri Lanka. Over four decades, the club has maintained an uninterrupted legacy of community impact, visionary commitment, and purpose-driven engagement.",
  vision: "To empower young leaders to drive positive change in their communities while fostering international understanding, fellowship, and lifelong connections.",
  mission: "To provide opportunities for youth to enhance their professional skills, addressing the physical and social needs of their communities through impactful service.",
  logo: "/images/Rotaract_club/Rotaract Logos/WhatsApp Image 2026-07-30 at 19.06.45.jpeg",
};

export const collaborationImpact: ImpactPoint[] = [
  {
    title: "Community",
    description: "Building stronger bonds and reaching underserved areas through shared resources.",
    icon: Users,
  },
  {
    title: "Healthcare",
    description: "Combining forces to deliver vital medical equipment and support.",
    icon: Heart,
  },
  {
    title: "Volunteers",
    description: "Mobilizing dedicated youth to execute large-scale on-ground projects.",
    icon: ShieldCheck,
  },
  {
    title: "Sustainable Impact",
    description: "Creating long-lasting benefits for communities rather than one-off solutions.",
    icon: TreePine,
  },
];

export const rotaractActivities: ActivityItem[] = [
  {
    id: "chammak-challo",
    title: "Chammak Challo",
    period: "Mid 2025",
    description: "A cultural youth development and engagement program.",
    coverImage: "/images/Rotaract_club/Chammak challo/WhatsApp Image 2026-07-30 at 19.07.56.jpeg",
    stats: [
      { label: "Participants", value: "200+" },
      { label: "Performances", value: "15+" },
      { label: "Hours", value: "48+" },
    ],
  },
  {
    id: "hopper-night",
    title: "Hopper Night",
    period: "Late 2024",
    description: "An engaging community service and fundraising event bringing people together.",
    coverImage: "/images/Rotaract_club/Hopper Night/WhatsApp Image 2026-07-30 at 19.07.26.jpeg",
    stats: [
      { label: "Attendees", value: "150+" },
      { label: "Funds Raised", value: "LKR 50K+" },
      { label: "Volunteers", value: "20+" },
    ],
  },
];

export const rotaractTeam: TeamMember[] = [
  { name: "Abdallah Shafeek", position: "Marketing", photo: "/images/Rotaract_club/Team Rotaract/Abdallah shafeek - Marketing_.jpg" },
  { name: "Abdul Hameed", position: "Finance", photo: "/images/Rotaract_club/Team Rotaract/Abdul Hameed - Finance_.jpg" },
  { name: "Abdulrahman", position: "Programme Development", photo: "/images/Rotaract_club/Team Rotaract/Abdulrahman - Programme Development_.jpg" },
  { name: "Abdurrahman", position: "Organising Committee Co-President", photo: "/images/Rotaract_club/Team Rotaract/Abdurrahman - Organising committee Co president_.jpg" },
  { name: "Afrah Sahal", position: "Marketing", photo: "/images/Rotaract_club/Team Rotaract/Afrah Sahal - Marketing_.jpg" },
  { name: "Ahamed Ajmal", position: "Program Development", photo: "/images/Rotaract_club/Team Rotaract/Ahamed Ajmal - Program Development_.jpg" },
  { name: "Ansaf", position: "Public Relations", photo: "/images/Rotaract_club/Team Rotaract/Ansaf - public Relations_.jpg" },
  { name: "Ayna", position: "Vice President", photo: "/images/Rotaract_club/Team Rotaract/Ayna - vice president_.jpg" },
  { name: "Aysha Shiyam", position: "Public Relations", photo: "/images/Rotaract_club/Team Rotaract/Aysha shiyam - public relations_.jpg" },
  { name: "Brandon Leon", position: "Programme Development", photo: "/images/Rotaract_club/Team Rotaract/Brandon Leon - Programme Development_.jpg" },
  { name: "Chithari Gunasekara", position: "Programme Development", photo: "/images/Rotaract_club/Team Rotaract/Chithari Gunasekara - Programme  Development_.jpg" },
  { name: "Fathima Izra", position: "Event and Logistics", photo: "/images/Rotaract_club/Team Rotaract/Fathima Izra - Event and Logistics_.jpg" },
  { name: "Musthaq", position: "Event and Logistics", photo: "/images/Rotaract_club/Team Rotaract/Musthaq - Event and Logistics_.jpg" },
  { name: "Sanithya Weerakkody", position: "Vice President", photo: "/images/Rotaract_club/Team Rotaract/Sanithya weerakkody - Vice President.jpg" },
  { name: "Shifa", position: "Public Relations", photo: "/images/Rotaract_club/Team Rotaract/Shifa  - Public Relations_.jpg" },
  { name: "Suhaib Imran", position: "Finance", photo: "/images/Rotaract_club/Team Rotaract/Suhaib Imran - Finance_.jpg" },
  { name: "Uvini Nisakya", position: "Marketing", photo: "/images/Rotaract_club/Team Rotaract/Uvini Nisakya -  Marketing_.jpg" },
  { name: "Yumni", position: "Event Manager", photo: "/images/Rotaract_club/Team Rotaract/Yumni - Event Manager_.jpg" },
  { name: "Zaid Imthiyaz", position: "Public Relations", photo: "/images/Rotaract_club/Team Rotaract/Zaid imthiyaz - Public Relations_.jpg" },
  { name: "Insaf", position: "Editor", photo: "/images/Rotaract_club/Team Rotaract/insaf - editor.jpg" },
  { name: "Yusuf", position: "Event and Logistics", photo: "/images/Rotaract_club/Team Rotaract/yusuf - Event and logistics.jpg" },
];

export const collaborationTimeline: CollaborationTimelineNode[] = [
  { title: "Bloom '26", description: "Providing vision and funding" },
  { title: "Rotaract Club", description: "Providing volunteers and ground support" },
  { title: "Communities", description: "Identifying critical needs" },
  { title: "Hospitals", description: "Receiving essential equipment" },
  { title: "Children", description: "Benefiting from improved healthcare" },
];
