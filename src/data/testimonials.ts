export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  companyName: string;
  designation: string;
  relatedProject: string;
}

/**
 * Genuine client testimonials only.
 * Leave empty until verified client feedback is provided;
 * the UI renders a clean placeholder-ready state without inventing fake reviews.
 */
export const testimonials: TestimonialItem[] = [];
