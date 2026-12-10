"use client";

import { useEffect, useRef } from "react";
import { trackViewPortfolio, trackViewService } from "@/lib/analytics";

type PageViewTrackerProps =
  | {
      type: "service";
      serviceName: string;
      serviceSlug: string;
    }
  | {
      type: "portfolio";
      projectName: string;
      projectSlug: string;
      projectCategory: string;
    };

export function PageViewTracker(props: PageViewTrackerProps) {
  const lastTrackedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const key =
      props.type === "service"
        ? `service:${props.serviceSlug}`
        : `portfolio:${props.projectSlug}`;

    if (lastTrackedKeyRef.current === key) return;
    lastTrackedKeyRef.current = key;

    if (props.type === "service") {
      trackViewService({
        serviceName: props.serviceName,
        serviceSlug: props.serviceSlug,
        viewSource: "page",
      });
    } else {
      trackViewPortfolio({
        projectName: props.projectName,
        projectSlug: props.projectSlug,
        projectCategory: props.projectCategory,
      });
    }
  }, [props]);

  return null;
}
