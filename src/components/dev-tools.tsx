"use client";

import * as React from "react";

export function DevTools() {
  const [AgentationComp, setAgentationComp] =
    React.useState<React.ComponentType | null>(null);

  React.useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    void import("react-grab");
    void import("agentation").then((mod) => {
      setAgentationComp(() => mod.Agentation);
    });
  }, []);

  if (process.env.NODE_ENV !== "development" || !AgentationComp) {
    return null;
  }

  return <AgentationComp />;
}
