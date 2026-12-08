export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  kind: "Solo project" | "Team project";
  status: "Live" | "In progress" | "Source only";
  summary: string;
  problem: string;
  constraint: string;
  solved: string[];
  tags: string[];
  links: ProjectLink[];
  image?: string
  video?: string
  poster?: string
  imageAlt: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "online-store",
    title: "Online Store",
    kind: "Team project",
    status: "Source only",
    summary:
      "A React-based e-commerce application featuring product browsing, order tracking, and order management.",
    problem:
      "Building a cohesive shopping and order management experience across multiple pages while integrating with an existing backend API.",
    constraint:
      "Working within an existing application architecture, shared React contexts, and backend-provided API functionality.",
    solved: [
      "Designed and implemented the Shop by Category page, including category product counts fetched from the API",
      "Built the My Orders page with order summaries, status indicators, and API-driven pagination",
      "Developed detailed order views displaying order items, shipping information, payment details, and order progress",
      "Implemented a custom order progress bar mapping order statuses to their respective stages",
      "Added order cancellation with confirmation, API integration, and updated order status",
      "Handled loading, error, and empty states across implemented features",
      "Tested the complete application and identified and fixed bugs across teammates' components",
    ],
    tags: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Context API",
      "Axios",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SaraAlaaAbdelhady/Online-Store",
      },
    ],
    video: "https://res.cloudinary.com/wqhkwo7c/video/upload/v1796726014/OnlineStore-compressed.mp4",
    poster: "../../public/OnlineStorePoster.jpg",
    imageAlt: "Screenshot of the Online Store orders page",
  },
  {
    slug: "admin-dashboard",
    title: "Admin Dashboard",
    kind: "Team project",
    status: "Source only",
    summary:
      "A React-based e-commerce administration dashboard featuring a comprehensive product creation form, validation, and multi-image upload management.",
    problem:
      "Building a reliable product creation workflow that handles extensive product information, image uploads, validation, and API submission.",
    constraint:
      "Managing image files separately from form data while maintaining validation, submission states, and a consistent user experience.",
    solved: [
      "Built a product creation form with controlled inputs, reusable components, and field validation",
      "Implemented a multi-image gallery with previews, individual removal, and a five-image limit",
      "Constructed multipart FormData to submit product details and image files through the existing API",
      "Implemented asynchronous submission with loading states, success notifications, and error handling",
      "Handled backend validation errors, including duplicate product names and SKUs",
      "Integrated successful product creation with navigation back to the products page",
    ],
    tags: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Context API",
      "FormData",
      "File Handling",
    ],
    links: [],
    video: "https://res.cloudinary.com/wqhkwo7c/video/upload/v1796725779/AdminDashboard-compressed.mp4",
    poster: "../../public/AdminDashboardPoster.jpg",
    imageAlt: "Screenshot of the Add Product form",
  }
];
