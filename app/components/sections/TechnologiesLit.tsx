"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function TechnologiesLit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const highlight = highlightRef.current;

    if (!container || !highlight) return;

    const firstItem = container.querySelector(".grid-item:first-child");

    const moveToElement = (element: HTMLElement) => {
      if (element) {
        const rect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        highlight.style.transform = `translate(${
          rect.left - containerRect.left
        }px, ${rect.top - containerRect.top}px)`;
        highlight.style.width = `${rect.width}px`;
        highlight.style.height = `${rect.height}px`;

        if (element === firstItem) {
          highlight.style.transform = `translate(0px, 0px)`;
          highlight.style.width = `${rect.width}px`;
          highlight.style.height = `${rect.height}px`;
        }
        // Remove invert class from all images
        container.querySelectorAll("img").forEach((img) => {
          img.classList.remove("invert");
        });

        // Add invert class to the image in the current grid item
        const currentImage = element.querySelector("img");
        if (currentImage) {
          currentImage.classList.add("invert");
        }
      }
    };

    const moveHighlight = (e: MouseEvent) => {
      const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);

      if (hoveredElement && hoveredElement.classList.contains("grid-item")) {
        moveToElement(hoveredElement as HTMLElement);
      } else if (
        hoveredElement &&
        hoveredElement?.parentElement &&
        hoveredElement.parentElement.classList.contains("grid-item")
      ) {
        moveToElement(hoveredElement.parentElement);
      }
    };

    moveToElement(firstItem as HTMLElement);

    container.addEventListener("mousemove", moveHighlight);

    return () => {
      container.removeEventListener("mousemove", moveHighlight);
    };
  }, []);

  return (
    <section className="pb-24 px-4 lg:px-8">
      <LetterScroll />

      <h4 className="font-semibold uppercase mb-4">Professional at</h4>
      <div ref={containerRef} className="relative">
        <div ref={gridRef} className="hidden lg:grid grid-rows-2">
          <div className="grid grid-cols-3 border-b border-neutral-300 h-[clamp(200px,20vw,400px)]">
            <a
              href="https://aws.amazon.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit AWS website"
            >
              <Image
                src="/images/svg/aws-logo.svg"
                alt="AWS"
                width={90}
                height={90}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://azure.microsoft.com/en-us/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit Azure website"
            >
              <Image
                src="/images/svg/azure-logo.svg"
                alt="Azure"
                width={150}
                height={150}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://www.vmware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center group cursor-pointer"
              aria-label="Visit VMware website"
            >
              <Image
                src="/images/svg/vmware-logo.svg"
                alt="VMware"
                width={200}
                height={200}
                className="z-10 transition-all duration-300"
              />
            </a>
          </div>

          <div className="grid grid-cols-7 h-[clamp(200px,15vw,400px)]">
            <a
              href="https://registry.terraform.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit Terraform website"
            >
              <Image
                src="/images/svg/terraform-logo.svg"
                alt="Terraform"
                width={80}
                height={80}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://developer.hashicorp.com/packer"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit Packer website"
            >
              <Image
                src="/images/svg/packer-logo.svg"
                alt="Packer"
                width={80}
                height={80}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://kubernetes.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit Kubernetes website"
            >
              <Image
                src="/images/svg/kubernetes-logo.svg"
                alt="Kubernetes"
                width={60}
                height={60}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://about.gitlab.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit Gitlab website"
            >
              <Image
                src="/images/svg/gitlab-logo.svg"
                alt="GitLab"
                width={150}
                height={150}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://www.ansible.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit Ansible website"
            >
              <Image
                src="/images/svg/ansible-logo.svg"
                alt="Ansible"
                width={100}
                height={100}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://tailwindcss.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer z-10"
              aria-label="Visit TailwindCSS website"
            >
              <Image
                src="/images/svg/tailwindcss-logo.svg"
                alt="TailwindCSS"
                width={70}
                height={70}
                className="z-10 transition-all duration-300"
              />
            </a>
            <a
              href="https://www.typescriptlang.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid-item flex items-center justify-center group h-[clamp(200px,20vw,400px)]"
              aria-label="Visit TypeScript website"
            >
              <Image
                src="/images/svg/typescript-logo.svg"
                alt="TypeScript"
                width={90}
                height={90}
                className="z-10 transition-all duration-300"
              />
            </a>
          </div>
        </div>

        {/* Grid for mobile */}
        <div className="grid grid-cols-2 lg:hidden">
          <a
            href="https://aws.amazon.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-r border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit AWS website"
          >
            <Image
              src="/images/svg/aws-logo.svg"
              alt="AWS"
              width={90}
              height={90}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://azure.microsoft.com/en-us/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit Azure website"
          >
            <Image
              src="/images/svg/azure-logo.svg"
              alt="Azure"
              width={150}
              height={150}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://www.vmware.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-r border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit VMware website"
          >
            <Image
              src="/images/svg/vmware-logo.svg"
              alt="VMware"
              width={200}
              height={200}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://registry.terraform.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit Terraform website"
          >
            <Image
              src="/images/svg/terraform-logo.svg"
              alt="Terraform"
              width={80}
              height={80}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://developer.hashicorp.com/packer"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-r border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit Packer website"
          >
            <Image
              src="/images/svg/packer-logo.svg"
              alt="Packer"
              width={80}
              height={80}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://kubernetes.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit Kubernetes website"
          >
            <Image
              src="/images/svg/kubernetes-logo.svg"
              alt="Kubernetes"
              width={60}
              height={60}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://about.gitlab.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-r border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit Gitlab website"
          >
            <Image
              src="/images/svg/gitlab-logo.svg"
              alt="GitLab"
              width={150}
              height={150}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://www.ansible.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-b border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit Ansible website"
          >
            <Image
              src="/images/svg/ansible-logo.svg"
              alt="Ansible"
              width={100}
              height={100}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://tailwindcss.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center border-r border-neutral-300 group cursor-pointer h-[clamp(200px,20vw,400px)]"
            aria-label="Visit TailwindCSS website"
          >
            <Image
              src="/images/svg/tailwindcss-logo.svg"
              alt="TailwindCSS"
              width={70}
              height={70}
              className="z-10 transition-all duration-300"
            />
          </a>
          <a
            href="https://www.typescriptlang.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid-item flex items-center justify-center group h-[clamp(200px,20vw,400px)]"
            aria-label="Visit TypeScript website"
          >
            <Image
              src="/images/svg/typescript-logo.svg"
              alt="TypeScript"
              width={90}
              height={90}
              className="z-10 transition-all duration-300"
            />
          </a>
        </div>
        <div
          ref={highlightRef}
          className="highlight hidden sm:block absolute top-0 left-0 bg-foreground pointer-events-none transition-all duration-300"
        ></div>
      </div>
    </section>
  );
}

function LetterScroll() {
  const containerRef = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.to(".letter", {
      yPercent: 100,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "40% 95%",
        end: "100% 80%",
        scrub: 1,
      },
      stagger: {
        each: 0.05,
        from: "random",
      },
    });
  }, []);

  return (
    <ul
      ref={containerRef}
      className="letter-scroll flex flex-col justify-center items-center h-[500px] lg:h-[800px] py-24"
    >
      <li className="text-[clamp(48px,14vw,250px)] font-bold tracking-tight leading-[0.85] overflow-hidden flex">
        <span className="letter relative inline-block">
          <span>M</span>
          <span className="absolute bottom-full left-0">M</span>
        </span>
        <span className="letter relative inline-block">
          <span>O</span>
          <span className="absolute bottom-full left-0">O</span>
        </span>
        <span className="letter relative inline-block">
          <span>D</span>
          <span className="absolute bottom-full left-0">D</span>
        </span>
        <span className="letter relative inline-block">
          <span>E</span>
          <span className="absolute bottom-full left-0">E</span>
        </span>
        <span className="letter relative inline-block">
          <span>R</span>
          <span className="absolute bottom-full left-0">R</span>
        </span>
        <span className="letter relative inline-block">
          <span>N</span>
          <span className="absolute bottom-full left-0">N</span>
        </span>
      </li>
      <li className="text-[clamp(48px,14vw,250px)] font-bold tracking-tight leading-[0.9] lg:leading-[0.85] overflow-hidden flex">
        <span className="letter relative inline-block">
          <span>T</span>
          <span className="absolute bottom-full left-0">T</span>
        </span>
        <span className="letter relative inline-block">
          <span>E</span>
          <span className="absolute bottom-full left-0">E</span>
        </span>
        <span className="letter relative inline-block">
          <span>C</span>
          <span className="absolute bottom-full left-0">C</span>
        </span>
        <span className="letter relative inline-block mr-[clamp(16px,4.5vw,72px)]">
          <span>H</span>
          <span className="absolute bottom-full left-0">H</span>
        </span>

        <span className="letter relative inline-block">
          <span>S</span>
          <span className="absolute bottom-full left-0">S</span>
        </span>
        <span className="letter relative inline-block">
          <span>T</span>
          <span className="absolute bottom-full left-0">T</span>
        </span>
        <span className="letter relative inline-block">
          <span>A</span>
          <span className="absolute bottom-full left-0">A</span>
        </span>
        <span className="letter relative inline-block">
          <span>C</span>
          <span className="absolute bottom-full left-0">C</span>
        </span>
        <span className="letter relative inline-block">
          <span>K</span>
          <span className="absolute bottom-full left-0">K</span>
        </span>
      </li>
    </ul>
  );
}
