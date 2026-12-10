import { company } from "@/data/company";
import { faqs } from "@/data/faqs";
import { industries } from "@/data/industries";
import { processStages } from "@/data/process";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { techStack } from "@/data/techStack";
import type { RagChunk } from "./types";

/**
 * Converts GenPixel's structured TypeScript data modules into semantic RAG chunks.
 */
export function buildChunks(): RagChunk[] {
  const chunks: RagChunk[] = [];

  // 1. Company overview & contact
  chunks.push({
    id: "company-overview",
    category: "company",
    title: `${company.name} Studio Overview & Contact`,
    url: "/about",
    keywords: [
      "genpixel",
      "studio",
      "about",
      "contact",
      "email",
      "phone",
      "remote",
      "engineers",
    ],
    content: [
      `${company.legalName} (${company.name}) — ${company.tagline}`,
      company.heroDescription,
      company.aboutSummary,
      ...company.aboutPhilosophy,
      `Location: ${company.location}.`,
      `Metrics: ${company.studioMetrics.map((m) => `${m.value} ${m.label}`).join("; ")}.`,
      `Contact Email: ${company.contact.email}. Phones: ${company.contact.phones.join(", ")}.`,
    ].join("\n"),
  });

  // 2. Why Choose Us
  chunks.push({
    id: "company-why-choose-us",
    category: "company",
    title: "Why Choose GenPixel",
    url: "/about",
    keywords: ["why", "choose", "differentiators", "direct", "maintainable", "support"],
    content: company.whyChooseUs
      .map((item) => `${item.number}. ${item.title}: ${item.description}`)
      .join("\n"),
  });

  // 3. Services (1 chunk per service)
  for (const service of services) {
    chunks.push({
      id: `service-${service.slug}`,
      category: "service",
      title: service.title,
      slug: service.slug,
      url: `/services/${service.slug}`,
      keywords: [
        service.title.toLowerCase(),
        service.shortTitle.toLowerCase(),
        ...service.offerings.map((o) => o.toLowerCase()),
      ],
      content: [
        `Service: ${service.title} (${service.shortTitle})`,
        `Summary: ${service.summary}`,
        `Business Benefit: ${service.businessBenefit}`,
        `Ideal For: ${service.idealFor}`,
        `Offerings: ${service.offerings.join(", ")}.`,
        `Key Deliverables: ${service.deliverables.join(", ")}.`,
      ].join("\n"),
    });
  }

  // 4. Projects / Case Studies (2 chunks per project for crisp retrieval)
  for (const project of projects) {
    const baseKeywords = [
      project.name.toLowerCase(),
      project.category.toLowerCase(),
      project.industry.toLowerCase(),
      ...project.technologies.map((t) => t.toLowerCase()),
    ];

    chunks.push({
      id: `project-${project.slug}-overview`,
      category: "project",
      title: `${project.name} — Overview & Stack`,
      slug: project.slug,
      url: `/work/${project.slug}`,
      keywords: baseKeywords,
      content: [
        `Project Case Study: ${project.name}`,
        `Category: ${project.category} | Industry: ${project.industry}`,
        `Summary: ${project.shortDescription}`,
        `Technologies Used: ${project.technologies.join(", ")}.`,
        `Our Contribution: ${project.contribution}.`,
        project.liveUrl ? `Live URL: ${project.liveUrl}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });

    chunks.push({
      id: `project-${project.slug}-solution`,
      category: "project",
      title: `${project.name} — Challenges & Solution`,
      slug: project.slug,
      url: `/work/${project.slug}`,
      keywords: baseKeywords,
      content: [
        `Project: ${project.name} (${project.category})`,
        `Challenges Addressed: ${project.challengesAddressed}`,
        `Solution Delivered: ${project.solutionDelivered}`,
        `Main Features: ${project.mainFeatures.join("; ")}.`,
        project.measurableResults?.length
          ? `Results: ${project.measurableResults.join("; ")}.`
          : "",
      ]
        .filter(Boolean)
        .join("\n"),
    });
  }

  // 5. FAQs (1 chunk per FAQ)
  faqs.forEach((faq, index) => {
    chunks.push({
      id: `faq-${index + 1}`,
      category: "faq",
      title: faq.question,
      url: "/#faq",
      keywords: faq.question
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .split(/\s+/)
        .filter((w) => w.length > 3),
      content: `FAQ Question: ${faq.question}\nAnswer: ${faq.answer}`,
    });
  });

  // 6. Delivery Process
  chunks.push({
    id: "process-stages",
    category: "process",
    title: "GenPixel Software Delivery Process",
    url: "/process",
    keywords: ["process", "workflow", "stages", "discovery", "design", "qa", "deployment"],
    content: processStages
      .map(
        (stage) =>
          `${stage.number}. ${stage.title}: ${stage.summary} (Outputs: ${stage.outputs.join(", ")})`,
      )
      .join("\n"),
  });

  // 7. Industries
  chunks.push({
    id: "industries-served",
    category: "industry",
    title: "Industries GenPixel Serves",
    url: "/services",
    keywords: industries.map((i) => i.name.toLowerCase()),
    content: industries
      .map((ind) => `${ind.name}: ${ind.focus}`)
      .join("\n"),
  });

  // 8. Tech Stack
  for (const cat of techStack) {
    chunks.push({
      id: `tech-${cat.id}`,
      category: "tech",
      title: `Tech Stack: ${cat.label}`,
      url: "/about",
      keywords: [cat.label.toLowerCase(), ...cat.items.map((i) => i.toLowerCase())],
      content: `${cat.label} — ${cat.description}\nTechnologies: ${cat.items.join(", ")}.`,
    });
  }

  return chunks;
}
