export const origin = "https://launchly-ai.netlify.app";

export const pages = {
  "/": ["Discover Tech Products and AI Tools", "Explore featured launches, trending apps and AI tools. Share your product and discover what the Launchly community recommends."],
  "/products": ["Browse Tech Products", "Search Launchly for new web apps, mobile apps and developer tools. Explore product tags and community votes."],
  "/guide": ["Product Launch Guides", "Learn how to prepare, publish and promote your product with practical guides for makers on Launchly."],
  "/blog": ["Technology and Product Blog", "Read Launchly articles on software, emerging technology and building products."],
  "/contact": ["Contact", "Find contact information and send the Launchly team a question about products, accounts or the platform."],
};

const accountTitles = {
  "/login": "Sign in",
  "/register": "Create an account",
  "/dashboard": "Dashboard",
  "/dashboard/profile": "Membership",
  "/dashboard/dashboardProfile": "My profile",
  "/dashboard/statistics": "Platform statistics",
  "/dashboard/manageUsers": "Manage users",
  "/dashboard/manageCoupons": "Manage coupons",
  "/dashboard/reviewQueue": "Review queue",
  "/dashboard/reportedContents": "Reported content",
  "/dashboard/addProduct": "Add product",
  "/dashboard/myProducts": "My products",
  "/dashboard/reportDetails/:id": "Report details",
  "/dashboard/product_details/:id": "Review product",
  "/dashboard/products/:id": "Product details",
  "/products/:id": "Product details",
  "/products/review": "Product reviews",
};

export function metadata(path) {
  const page = pages[path];
  const title = page?.[0] ?? accountTitles[path] ?? "Page unavailable";
  return {
    title: title + " | Launchly",
    description: page?.[1] ?? title + " on Launchly.",
    robots: page ? "index,follow" : "noindex,follow",
    canonical: page ? origin + path : null,
  };
}
