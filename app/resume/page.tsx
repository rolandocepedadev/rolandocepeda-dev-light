"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

declare global {
  interface Window {
    pdfjsLib: {
      getDocument: (url: string) => { promise: Promise<PDFDocument> };
      GlobalWorkerOptions: { workerSrc: string };
    };
  }
}

interface PDFDocument {
  numPages: number;
  getPage: (pageNum: number) => Promise<PDFPage>;
}

interface PDFPage {
  render: (renderContext: {
    canvasContext: CanvasRenderingContext2D;
    viewport: PDFViewport;
  }) => { promise: Promise<void> };
  getViewport: (params: { scale: number }) => PDFViewport;
}

interface PDFViewport {
  width: number;
  height: number;
}

export default function ResumePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scale, setScale] = useState(1.2);
  const [totalPages, setTotalPages] = useState(0);
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>(null);

  useEffect(() => {
    // Load PDF.js from CDN
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.onload = () => {
      loadPDF();
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const loadPDF = async () => {
    try {
      if (!window.pdfjsLib) {
        throw new Error("PDF.js not loaded");
      }

      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

      const pdf = await window.pdfjsLib.getDocument(
        "/files/black_label_resume_cepeda.pdf",
      ).promise;
      setPdfDoc(pdf);
      setTotalPages(pdf.numPages);
    } catch (err) {
      console.error("Error loading PDF:", err);
      setError("Failed to load resume");
      setLoading(false);
    }
  };

  const renderAllPages = useCallback(async () => {
    if (!pdfDoc || !containerRef.current) return;

    try {
      setLoading(true);

      // Clear existing pages
      const container = containerRef.current;
      container.innerHTML = "";

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const viewport = page.getViewport({ scale });

        // Create canvas for this page
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) continue;

        canvas.height = viewport.height;
        canvas.width = viewport.width;
        canvas.className =
          "shadow-lg rounded-lg bg-white mb-6 max-w-full h-auto";

        const renderContext = {
          canvasContext: context,
          viewport: viewport,
        };

        await page.render(renderContext).promise;

        // Create wrapper div for each page
        const pageWrapper = document.createElement("div");
        pageWrapper.className = "flex justify-center";
        pageWrapper.appendChild(canvas);
        container.appendChild(pageWrapper);
      }

      setLoading(false);
    } catch (err) {
      console.error("Error rendering pages:", err);
      setError("Failed to render pages");
      setLoading(false);
    }
  }, [pdfDoc, totalPages, scale]);

  useEffect(() => {
    if (pdfDoc) {
      renderAllPages();
    }
  }, [pdfDoc, renderAllPages]);

  const zoomIn = () => {
    const newScale = Math.min(scale + 0.2, 2.5);
    setScale(newScale);
  };

  const zoomOut = () => {
    const newScale = Math.max(scale - 0.2, 0.6);
    setScale(newScale);
  };

  const downloadPDF = () => {
    const link = document.createElement("a");
    link.href = "/files/black_label_resume_cepeda.pdf";
    link.download = "Rolando_Cepeda_Resume.pdf";
    link.click();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            Error Loading Resume
          </h1>
          <p className="text-text-secondary mb-6">{error}</p>
          <button
            onClick={() => window.close()}
            className="px-4 py-2 bg-accent hover:bg-accent-hover text-text-primary rounded-lg transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Controls */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-10 bg-background/90 backdrop-blur-md border-b border-border-subtle shadow-sm"
      >
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-text-primary">
                Resume - Rolando Cepeda
              </h1>
              {totalPages > 0 && (
                <span className="text-sm text-text-secondary bg-section-alt px-2 py-1 rounded-md">
                  {totalPages} {totalPages === 1 ? "page" : "pages"}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Zoom Controls */}
              <button
                onClick={zoomOut}
                className="p-2 hover:bg-hover-surface rounded-lg transition-colors"
                title="Zoom Out"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </button>

              <span className="text-sm text-text-secondary min-w-[60px] text-center bg-section-alt px-2 py-1 rounded-md">
                {Math.round(scale * 100)}%
              </span>

              <button
                onClick={zoomIn}
                className="p-2 hover:bg-hover-surface rounded-lg transition-colors"
                title="Zoom In"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>

              <div className="w-px h-6 bg-border-subtle mx-2" />

              {/* Scroll to Top */}
              <button
                onClick={scrollToTop}
                className="p-2 hover:bg-hover-surface rounded-lg transition-colors"
                title="Scroll to Top"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
              </button>

              <div className="w-px h-6 bg-border-subtle mx-2" />

              {/* Download Button */}
              <button
                onClick={downloadPDF}
                className="flex items-center gap-2 px-3 py-2 bg-accent hover:bg-accent-hover text-text-primary rounded-lg transition-colors text-sm font-medium"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                  />
                </svg>
                Download
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* PDF Content */}
      <div className="max-w-4xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
                <span className="text-text-secondary text-lg">
                  Loading resume...
                </span>
              </div>
            </div>
          )}

          {/* All pages container */}
          <div
            ref={containerRef}
            className={`transition-opacity duration-300 ${
              loading ? "opacity-30" : "opacity-100"
            }`}
            style={{
              filter: loading ? "blur(1px)" : "none",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
