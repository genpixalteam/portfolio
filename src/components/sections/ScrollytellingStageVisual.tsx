"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Lock, ShieldCheck } from "lucide-react";

interface ScrollytellingStageVisualProps {
  activeStage: number;
}

export function ScrollytellingStageVisual({
  activeStage,
}: ScrollytellingStageVisualProps) {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, y: 18, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -14, scale: 0.98 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div className="relative flex h-full w-full items-center justify-center [perspective:1400px]">
      <AnimatePresence mode="wait">
        {activeStage === 0 && (
          <motion.div
            key="stage-0"
            {...motionProps}
            className="w-full max-w-xl [transform:rotateY(-6deg)_rotateX(3deg)]"
          >
            {/* Studio Tablet Frame */}
            <div className="relative rounded-[22px] bg-gradient-to-b from-[#3a403c] to-[#1e2320] p-[3px] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.75)]">
              <div className="relative overflow-hidden rounded-[20px] bg-[#0a0c0b] p-3 sm:p-4">
                <div className="mx-auto mb-2.5 h-1.5 w-1.5 rounded-full bg-[#242a26]" />
                <div className="relative overflow-hidden rounded-[10px] border border-[#242e28] bg-[#111613] p-5 text-[#f4f6f4]">
                  <div className="flex items-center justify-between border-b border-[#242e28] pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#9ca8a0]">
                        Project Plan &amp; Design Preview
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#10b981]">
                      Step 1 of 4
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-12 gap-4">
                    <div className="col-span-7 space-y-3 rounded-md border border-[#242e28] bg-[#161d19] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#9ca8a0]">
                        Understanding Your Goals
                      </p>
                      <p className="text-sm font-semibold">
                        Customer Journey &amp; Layout Plan
                      </p>
                      <div className="space-y-2 pt-1">
                        {[
                          "01 · Clear Customer Flow",
                          "02 · Page-by-Page Wireframes",
                          "03 · Interactive Design Approval",
                        ].map((row) => (
                          <div
                            key={row}
                            className="flex items-center justify-between rounded bg-[#101512] px-3 py-2 font-mono text-[11px] text-[#d3dbd6]"
                          >
                            <span>{row}</span>
                            <Check className="h-3.5 w-3.5 text-[#10b981]" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-md border border-[#242e28] bg-[#161d19] p-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#9ca8a0]">
                          Brand &amp; Style
                        </p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <div className="h-8 rounded bg-[#f5f3ee]" />
                          <div className="h-8 rounded bg-[#059669]" />
                          <div className="h-8 rounded bg-[#141916] ring-1 ring-[#2e3832]" />
                          <div className="h-8 rounded bg-[#57605a]" />
                        </div>
                      </div>
                      <p className="mt-4 font-mono text-[10px] text-[#9ca8a0]">
                        Tailored to Your Brand
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.07]"
                />
              </div>
            </div>
          </motion.div>
        )}

        {activeStage === 1 && (
          <motion.div
            key="stage-1"
            {...motionProps}
            className="w-full max-w-xl"
          >
            {/* Studio Laptop Frame */}
            <div className="mx-auto w-[92%] rounded-t-[16px] bg-gradient-to-b from-[#454b47] to-[#232825] p-[2px] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.8)]">
              <div className="relative overflow-hidden rounded-t-[14px] bg-[#0a0c0b] px-3 pb-3 pt-2.5">
                <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-[#1a1f1c]" />
                <div className="rounded-[6px] border border-[#242e28] bg-[#0e1310] p-4 text-[#f4f6f4]">
                  <div className="flex items-center justify-between border-b border-[#242e28] pb-3">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#9ca8a0]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" />
                      <span>Connected Business System</span>
                    </div>
                    <span className="rounded bg-[#059669]/20 px-2 py-0.5 font-mono text-[10px] text-[#34d399]">
                      Built for Reliability
                    </span>
                  </div>

                  {/* Plain-English System Architecture */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[
                      { label: "Website & App", sub: "What customers see" },
                      { label: "Smart Logic", sub: "Runs your rules" },
                      { label: "Secure Data", sub: "Protects records" },
                      { label: "Tool Sync", sub: "CRM & payments" },
                    ].map((node, i) => (
                      <div
                        key={node.label}
                        className={`rounded border p-2.5 text-left ${
                          i === 1
                            ? "border-[#059669] bg-[#059669]/10"
                            : "border-[#242e28] bg-[#141a16]"
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#f4f6f4]">
                          {node.label}
                        </p>
                        <p className="mt-1 text-[10px] text-[#9ca8a0]">
                          {node.sub}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Automated Business Workflows */}
                  <div className="mt-4 space-y-2 rounded border border-[#242e28] bg-[#111613] p-3.5 text-[11px]">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#9ca8a0]">
                      What Works Behind the Scenes
                    </p>
                    {[
                      "New customer inquiry → Instant email & team alert",
                      "Online payment → Automatic invoice & order update",
                      "Daily backups → Business data safely stored",
                    ].map((flow) => (
                      <div
                        key={flow}
                        className="flex items-center gap-2 text-[#d3dbd6]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                        <span>{flow}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Aluminum Unibody Laptop Base */}
            <div className="relative mx-auto h-3.5 w-full rounded-b-xl bg-gradient-to-b from-[#555c58] via-[#3a403d] to-[#232825] shadow-xl">
              <div className="mx-auto h-1.5 w-20 rounded-b-md bg-[#262b28]" />
            </div>
          </motion.div>
        )}

        {activeStage === 2 && (
          <motion.div
            key="stage-2"
            {...motionProps}
            className="relative flex w-full max-w-xl items-end justify-center gap-4"
          >
            {/* Desktop Browser Window */}
            <div className="w-[82%] rounded-[14px] bg-gradient-to-b from-[#3f4541] to-[#222724] p-[2px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)]">
              <div className="overflow-hidden rounded-[12px] bg-[#111613]">
                <div className="flex items-center justify-between border-b border-[#242e28] bg-[#161c18] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38403b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38403b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38403b]" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded bg-[#101512] px-3 py-1 font-mono text-[10px] text-[#9ca8a0]">
                    <Lock className="h-2.5 w-2.5 text-[#10b981]" />
                    <span>yourbusiness.com</span>
                  </div>
                  <span className="w-8" />
                </div>

                <div className="p-5 text-[#f4f6f4]">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#10b981]">
                        Customer &amp; Team Portal
                      </p>
                      <h4 className="mt-1 text-base font-semibold">
                        Orders &amp; Client Requests
                      </h4>
                    </div>
                    <span className="rounded bg-[#059669] px-2.5 py-1 text-[11px] font-medium text-white">
                      Download Report
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {[
                      { k: "Active Clients", v: "1,428" },
                      { k: "Orders Today", v: "312" },
                      { k: "Response Time", v: "1.4 hrs" },
                    ].map((stat) => (
                      <div
                        key={stat.k}
                        className="rounded border border-[#242e28] bg-[#161d19] p-3"
                      >
                        <p className="font-mono text-[9px] text-[#9ca8a0]">
                          {stat.k}
                        </p>
                        <p className="mt-1 text-base font-semibold">{stat.v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2 rounded border border-[#242e28] bg-[#161d19] p-3 font-mono text-[10px]">
                    <div className="flex justify-between text-[#d3dbd6]">
                      <span>Order #4821 · Acme Logistics</span>
                      <span className="text-[#10b981]">Completed</span>
                    </div>
                    <div className="flex justify-between text-[#9ca8a0]">
                      <span>Order #4820 · Northwind Co.</span>
                      <span>In Progress</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Companion Smartphone Frame */}
            <div className="-ml-12 mb-[-10px] w-[32%] min-w-[140px] rounded-[24px] bg-gradient-to-b from-[#4f5651] to-[#232825] p-[2.5px] shadow-[0_25px_50px_-10px_rgba(0,0,0,0.9)]">
              <div className="overflow-hidden rounded-[22px] bg-[#0a0c0b] p-2">
                <div className="mx-auto mb-2 h-2.5 w-12 rounded-full bg-[#161a18]" />
                <div className="rounded-[14px] border border-[#242e28] bg-[#111613] p-3 text-[#f4f6f4]">
                  <p className="font-mono text-[8px] uppercase tracking-wider text-[#10b981]">
                    On Mobile
                  </p>
                  <p className="mt-1 text-xs font-semibold">Team Approvals</p>
                  <div className="mt-3 rounded bg-[#161d19] p-2.5">
                    <p className="font-mono text-[9px] text-[#9ca8a0]">
                      Waiting Review
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">4 Requests</p>
                  </div>
                  <div className="mt-2.5 rounded bg-[#059669] py-1.5 text-center text-[10px] font-medium text-white">
                    Approve All
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeStage === 3 && (
          <motion.div
            key="stage-3"
            {...motionProps}
            className="w-full max-w-xl"
          >
            {/* Studio Desktop Monitor */}
            <div className="rounded-[16px] bg-gradient-to-b from-[#464c48] to-[#232825] p-[3px] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)]">
              <div className="rounded-[13px] bg-[#0a0c0b] p-3">
                <div className="rounded-[8px] border border-[#242e28] bg-[#111613] p-5 text-[#f4f6f4]">
                  <div className="flex items-center justify-between border-b border-[#242e28] pb-3.5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#10b981]">
                        Live &amp; Ready for Customers
                      </p>
                      <h4 className="mt-0.5 text-base font-semibold">
                        Ongoing Reliability &amp; Support
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#059669]/15 px-3 py-1 font-mono text-[10px] text-[#34d399]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                      Online
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[
                      { label: "Availability", value: "Always On" },
                      { label: "Loading Speed", value: "Fast" },
                      { label: "Support", value: "Included" },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded border border-[#242e28] bg-[#161d19] p-3.5"
                      >
                        <p className="font-mono text-[10px] text-[#9ca8a0]">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-base font-semibold text-[#f4f6f4]">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2 rounded border border-[#242e28] bg-[#161d19] p-3.5 text-[11px]">
                    {[
                      "Launched smoothly with zero disruption to your business",
                      "Search-engine friendly so new customers can find you",
                      "Ongoing updates, security checks, and technical care",
                    ].map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2 text-[#d3dbd6]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Monitor Stand Neck & Foot */}
            <div className="mx-auto h-7 w-14 bg-gradient-to-b from-[#3a403d] to-[#232825]" />
            <div className="mx-auto h-2 w-40 rounded-full bg-gradient-to-r from-[#232825] via-[#4a504c] to-[#232825] shadow-lg" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
