// Example input used only when the visitor chooses an example.
export const SAMPLE_RESUME = `Aarya Sharma
Product Manager · Bengaluru, India
aarya.sharma@example.com · linkedin.com/in/aaryasharma

SUMMARY
Product manager with 3 years of experience building tools for small businesses. I work with design and engineering teams to improve the customer experience.

EXPERIENCE
Product Manager · Northstar · 2023–Present
• Worked on the customer onboarding flow.
• Worked with design and engineering on new features.
• Used customer feedback to improve the product.

Associate Product Manager · Fieldwork · 2021–2023
• Managed the product backlog and wrote user stories.
• Supported the launch of a new reporting dashboard.

SKILLS
Product strategy, user research, SQL, Figma, Jira, roadmapping

EDUCATION
B.Tech, Computer Science · 2021`;
export const SAMPLE_JOB = `Product Manager · Meridian
We are looking for a Product Manager to improve onboarding for our small-business customers.

You will own the roadmap, define success metrics, and run experiments with design and engineering. You will speak with customers and use product analytics to make decisions.

Requirements
• 3+ years in product management
• Experience with user research and cross-functional teams
• Strong SQL and product analytics skills
• Experience with A/B testing
• Clear written communication and stakeholder management`;

// Fictional results for demonstrating the revision journey, never user suggestions.
export const SAMPLE_REVISED = SAMPLE_RESUME
  .replace("Product manager with 3 years of experience building tools for small businesses. I work with design and engineering teams to improve the customer experience.", "Product manager with experience in product management for small-business tools. Use SQL, user research, and product analytics to define success metrics and prioritise the roadmap with cross-functional teams.")
  .replace("Worked on the customer onboarding flow.", "Led the customer onboarding redesign with design and engineering, reducing setup time by 25 percent for 200 customers.")
  .replace("Worked with design and engineering on new features.", "Owned cross-functional delivery of 3 onboarding experiments, using A/B testing to increase activation by 12 percent.")
  .replace("Used customer feedback to improve the product.", "Analysed customer interviews and SQL funnel data, prioritising fixes that reduced support tickets by 18 percent.")
  .replace("Managed the product backlog and wrote user stories.", "Managed the roadmap and stakeholder management across 2 teams, delivering 6 priority projects.")
  .replace("Supported the launch of a new reporting dashboard.", "Launched a reporting dashboard for 150 users and defined success metrics with customer-facing teams.");
