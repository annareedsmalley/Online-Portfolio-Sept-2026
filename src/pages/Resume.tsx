import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { ActionLink } from "@/components/ActionButton";
import resumeAsset from "@/assets/anna-smalley-resume.pdf.asset.json";

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-6 font-inter text-[18px] font-bold text-title md:text-[22px]">{children}</h2>
);

const Org = ({ children, className = "mt-6" }: { children: React.ReactNode; className?: string }) => (
  <p className={`${className} font-inter text-[15px] font-semibold text-title md:text-[17px]`}>{children}</p>
);

const Role = ({ children }: { children: React.ReactNode }) => (
  <p className="font-inter text-[15px] font-medium text-body italic md:text-[16px]">{children}</p>
);

const P = ({ children, className = "mt-4" }: { children: React.ReactNode; className?: string }) => (
  <p className={`${className} font-inter text-[15px] leading-[1.6] text-body md:text-[16px]`}>{children}</p>
);

const UL = ({ children, className = "mt-1.5 mb-4" }: { children: React.ReactNode; className?: string }) => (
  <ul className={`${className} space-y-2 pl-1`}>{children}</ul>
);

const LI = ({ children }: { children: React.ReactNode }) => (
  <li className="relative pl-5 font-inter text-[14px] leading-[1.55] text-body md:text-[15px]">
    <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-terracotta" />
    {children}
  </li>
);

const Resume = () => {
  return (
    <SiteLayout>
      <section className="bg-background">
        <div className="mx-auto max-w-[min(880px,92vw)] px-6 pb-20 pt-12 md:px-12 md:pt-20">
          <Reveal>
            <p className="font-inter text-[12px] font-semibold uppercase tracking-[0.16em] md:text-[14px]" style={{ color: "#c2363a" }}>
              Resume
            </p>
            <h1 className="mt-4 font-display font-normal text-[36px] leading-[1.05] text-title md:text-[52px]">
              Anna Smalley
            </h1>
            <p className="mt-3 font-inter text-[15px] font-medium text-body md:text-[17px]">
              Design Planning, Operations and Program Management
            </p>

            <P className="mt-4">
              Email: <a className="text-terracotta underline underline-offset-2" href="mailto:anna.smalley@gmail.com">anna.smalley@gmail.com</a>
              <br />
              Website: <a className="text-terracotta underline underline-offset-2" href="https://annasmalley.com">annasmalley.com</a> (password: anna2026)
              <br />
              LinkedIn: <a className="text-terracotta underline underline-offset-2" href="https://www.linkedin.com/in/anna-smalley-uxlead">linkedin.com/in/anna-smalley-uxlead</a>
              <br />
              Phone: <a className="text-terracotta underline underline-offset-2" href="tel:+14155688151">(415) 568-8151</a>
              <br />
              Location: Alameda, CA 94501, United States
            </P>

            <div className="mt-2">
              <ActionLink to={resumeAsset.url} external download="anna-smalley-resume.pdf" variant="ghost" size="md">
                Download Resume (PDF)
              </ActionLink>
            </div>
          </Reveal>

          <Reveal>
            <H2>Summary</H2>
            <P className="mt-3">
              I get teams with competing priorities to one decision without making the process mandatory. I put the decisions
              they care about in the room, so they show up. At Gap Inc., that got four brands to build one shared component
              foundation, with accessibility locked into every component, and the same process shipped the company's first
              customer-facing AI. I started my career in imagery operations, running Walmart.com's product imagery pipeline.
            </P>

            <H2>Design Operations Highlights</H2>
            <UL className="mt-3">
              <LI>
                Shipped 75% of a themeable component foundation for four brands in 10 months by building four standing
                rituals (daily working room, weekly open forum, weekly all-brand review, monthly per-brand session) where
                the brands made one decision on every shared component.
              </LI>
              <LI>
                Cut component redesign time from about three months to two weeks by moving four brands onto one
                shared system, with clear rules for what each component locked and what each brand could theme.
              </LI>
              <LI>
                Made escalations rare by creating a sign-off log that recorded every shared component's approval by brand
                and date.
              </LI>
              <LI>
                Kept 7 designers across four brands working without responsibility overlap by tracking each person's project
                assignments and time in a single resource plan.
              </LI>
              <LI>
                Made every one of thousands of Walmart.com product images traceable through photography and
                post-production by replacing the digital asset management platform, adding barcode scans at every stage,
                and building Visual Basic tools to clear the bottlenecks that became visible.
              </LI>
              <LI>
                Led the web cart and checkout track of Walmart.com's nine-month Operational Excellence program, putting
                $214M of a projected $278M on track, and set the team's delivery standard with Agile, Kanban and Axure
                documentation adopted across the organization.
              </LI>
            </UL>

            <H2>Experience</H2>

            <Org className="mt-3">LucidReview</Org>
            <Role>Founding Designer · Sept 2026 – Present</Role>
            <UL>
              <LI>
                Giving a two-person founding team one way of working by setting up its meeting cadence, Jira workflow, and
                process for reviewing and merging changes.
              </LI>
              <LI>
                Changing parts of the product before user research by defining its core vocabulary with the founder (for
                example, what to call an applicant when several people can submit one application).
              </LI>
              <LI>
                Designing the interface that lets decision-makers review and adjust AI-proposed reviewer assignments for
                competitive grants, fellowships, and award nominations, with procedural fairness as the product's core
                problem.
              </LI>
            </UL>

            <Org className="mt-3">Gap Inc.</Org>
            <Role>Sr. Manager of Product Design, eCommerce Browse · Aug 2024 – Nov 2025</Role>
            <UL>
              <LI>
                Led 7 product designers across search, navigation, product listing and product detail pages for Gap, Old
                Navy, Banana Republic and Athleta.
              </LI>
              <LI>
                Moved all four brands onto one headless UI platform by defining, with Design Systems, what every
                component locked (accessibility, core behavior, structure) and what each brand could theme.
              </LI>
              <LI>
                Made cross-functional review the team's default process, still in use after the migration ended, by building
                and running standing rituals with engineering, design systems, PM and accessibility.
              </LI>
              <LI>
                Let less experienced designers take on hard projects by organizing the team into brand and surface
                specialists, tracking their allocation, and pairing them for support.
              </LI>
              <LI>
                Cut returns 0.9% at Old Navy and Athleta, about $2.5M a year, by launching AI review summaries, Gap Inc.'s
                first customer-facing GenAI feature, through the same review process.
              </LI>
            </UL>

            <Role>Sr. Manager of Product Design, eCommerce Buy · Jan 2019 – Jul 2024</Role>
            <UL>
              <LI>Led 4 designers across cart, checkout, authentication and profile for all four brands.</LI>
              <LI>
                Helped drive 19 million new loyalty accounts in the first year of “One Membership, Four Brands” by leading
                UX for every non-marketing web touchpoint and coordinating three workstreams across brands, marketing
                and the app team.
              </LI>
              <LI>
                Sped up the customer checkout process by a cumulative 40% through two cart and checkout redesigns
                focused on removing friction.
              </LI>
              <LI>
                Raised cross-brand alignment and consistency by introducing journey mapping, lightweight experimentation
                and analytics-informed optimization.
              </LI>
            </UL>

            <Role>Lead Product Designer, Post-Purchase · Oct 2018 – Jan 2019</Role>
            <UL>
              <LI>
                Launched Gap Inc.'s first redesign of its Buy Online, Pick Up in Store program across all four Gap Inc. brands.
                Led design and content strategy for all customer touchpoints, including shipping and pickup
                communications across email, SMS and push notifications.
              </LI>
            </UL>

            <Org className="mt-3">Salesforce</Org>
            <Role>Lead Product Designer, Community Cloud · Nov 2016 – Dec 2017</Role>
            <UL>
              <LI>Designed the first version of Einstein Answers, an AI-powered answer engine for support content.</LI>
              <LI>Led UX integration of Quip and AI recommendations for people, groups and files.</LI>
              <LI>
                Led a mobile-focused design overhaul of the Community Cloud file management system, including sharing
                and viewing experiences.
              </LI>
            </UL>

            <Org className="mt-3">Walmart</Org>
            <Role>Sr. Product Design Manager and UX Manager · Feb 2014 – Nov 2016</Role>
            <UL>
              <LI>
                Led the cart and checkout track of Walmart's nine-month Operational Excellence program, applying an
                outside consultancy's method to the organization's internal processes as well as the customer's path through
                checkout, and delivered the resulting recommendations to senior leadership.
              </LI>
              <LI>
                Standardized UX work across the organization by setting up templates and documentation that teams
                adopted, while leading cart, checkout and product page redesigns.
              </LI>
              <LI>
                Represented Walmart in BRAID, UC Berkeley Haas's applied innovation roundtable, coaching MBA students in
                human-centered design. Brought my own designers in to mentor the students alongside me.
              </LI>
            </UL>

            <Role>Sr. Product Designer and Information Architect · Jan 2008 – Feb 2014</Role>
            <UL>
              <LI>
                Designed Walmart's first dropship marketplace, eLayaway, Site to Store with FedEx, HomeFree Shipping, and
                Pay with Cash (co-inventor, US Patent 8,615,439).
              </LI>
              <LI>Led a redesign of the company's photo product printing and shopping experience.</LI>
              <LI>
                Drove process change across the design and product workflow: UX-specific Agile and Kanban in Jira and
                GitHub, plus a new Axure system for delivering full-stack UX documentation to engineers, adopted as the UX
                team standard.
              </LI>
              <LI>Instigated and designed a peer-to-peer recognition tool adopted across the eCommerce organization.</LI>
            </UL>

            <Role>Ecommerce Imagery Operations Manager · Jan 2004 – Dec 2007</Role>
            <UL>
              <LI>
                Ran end-to-end product imagery pipeline for Walmart.com across photographers, stylists, post-production
                artists and merchants. Worked alongside the photo studio team as needed, styling shoots and retouching
                photography in Adobe Creative Suite.
              </LI>
              <LI>
                Removed pipeline bottlenecks by replacing the digital asset management platform, adding UPC barcode
                scans at every stage, and building custom Visual Basic tools.
              </LI>
            </UL>

            <H2>Community and Pro Bono</H2>
            <UL>
              <LI>
                Founder, Green Dot Project (Walmart). Led a 10-year sustainability initiative connecting eCommerce
                associates with Bay Area organizations including Alemany Farm, Save the Bay, Net Impact, UC Berkeley's
                Haas School of Business, and the SF Green Film Festival.
              </LI>
              <LI>
                Provided pro bono design support for nonprofits including OpenIDEO, Alameda Point Collaborative, Yerdle
                ReCommerce, Homebridge, and Fair Trade USA.
              </LI>
            </UL>

            <H2>Education</H2>
            <UL>
              <LI>Oberlin College. BA, Biopsychology (Concentration in Cognitive Science), 2001</LI>
            </UL>

            <H2>Certifications</H2>
            <UL>
              <LI>AI for Designers 5-Week Intensive, Patricia Reiners. Expected Dec 2026</LI>
              <LI>Agentic AI Intensive (HDSI), Harvard Data Science Initiative, 2026</LI>
              <LI>WAI0.1x Web Accessibility Certificate, W3Cx (edX), 2025</LI>
              <LI>Design Thinking Immersive Certificate, Cooper Professional Education, 2013</LI>
            </UL>

            <H2>Tools</H2>
            <P className="mt-3">
              Figma · Jira · Confluence · Adobe Creative Suite · GitHub · Claude Code, Design and Cowork · Lovable · Google
              Gemini
            </P>
          </Reveal>

          <div className="mt-6">
            <ActionLink to={resumeAsset.url} external download="anna-smalley-resume.pdf" variant="ghost" size="md">
              Download Resume (PDF)
            </ActionLink>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Resume;
