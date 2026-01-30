export interface Project {
  slug: string;
  title: string;
  category: string;
  image: string;
  color: string;
  year: string;
  objective: string;
  rationale: string;
  outcome: string;
  description: string;
  gallery: string[];
}

export const projects: Project[] = [
  {
    slug: "kinetic-flow",
    title: "Kinetic Flow",
    category: "Exhibition Design",
    year: "2023",
    description: "A large-scale kinetic installation exploring the relationship between digital data and physical weight.",
    objective: "To create an immersive spatial experience that translates complex data movement into tangible physical form.",
    rationale: "Using procedural patterns to mimic natural fluid dynamics, we established a bridge between digital logic and organic aesthetics, resulting in a space that feels alive.",
    outcome: "The installation was showcased at the 2023 Digital Arts Festival, attracting over 50,000 visitors and winning the 'Innovation in Space' award.",
    image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1200",
    color: "bg-blue-100",
    gallery: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "aether-ui",
    title: "Aether UI",
    category: "3D Design",
    year: "2024",
    description: "A framework for the next generation of spatial computing, focusing on tactile light and depth.",
    objective: "Define a new visual language for spatial computing interfaces that prioritizes depth and tactile feedback.",
    rationale: "We leveraged depth-sensing principles and glassmorphism to create a UI that feels tangible yet ethereal, moving beyond flat design into a truly three-dimensional workspace.",
    outcome: "Successfully integrated as the core design system for a major AR hardware manufacturer, reducing cognitive load for users by 25%.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    color: "bg-purple-100",
    gallery: [
      "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1605142859862-978be7eba909?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "neon-monolith",
    title: "Neon Monolith",
    category: "Architecture",
    year: "2022",
    description: "An architectural exploration of light as a solid material in urban planning.",
    objective: "Design a futuristic landmark that utilizes light as a primary structural element rather than just an accent.",
    rationale: "Explored the intersection of Brutalist architecture and cyber-vibrant lighting to provoke emotional responses and redefine navigation in urban spaces.",
    outcome: "Finalized as a permanent installation in a revitalized industrial district, serving as a beacon of modern community identity.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    color: "bg-indigo-900",
    gallery: [
      "https://images.unsplash.com/photo-1510519133418-66a7bb252883?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "organic-systems",
    title: "Organic Systems",
    category: "3D Design",
    year: "2023",
    description: "Computational growth studies using algorithmic solvers to generate intricate biological forms.",
    objective: "Simulate biological growth patterns using Houdini's VEX expressions to create hyper-realistic cellular structures.",
    rationale: "Focused on micro-details and sub-surface scattering to achieve a look that challenges the viewer's sense of scale, merging biological laws with digital freedom.",
    outcome: "Used as the visual foundation for a multi-award winning documentary series on cellular biology and future-nature.",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200",
    color: "bg-rose-100",
    gallery: [
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1620336655055-18881373d57d?auto=format&fit=crop&q=80&w=800"
    ]
  }
];