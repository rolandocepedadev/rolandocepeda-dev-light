"use client";

import useDocumentTitle from "../../hooks/useDocumentTitle";

export default function DocumentTitleChanger() {
  useDocumentTitle({
    defaultTitle: "Hey!!! 👋🏼",
    onBlurTitle: "Rolando Cepeda | DevOps Engineer",
  });

  // This component doesn't render anything
  return null;
}
