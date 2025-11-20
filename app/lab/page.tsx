"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Toolbar } from "../components/ui/Toolbar";
import LetterGlitch from "../components/ui/LetterGlitch";

interface TerminalLine {
  type: "command" | "output" | "system" | "animation";
  content: string;
  timestamp?: string;
}

const CubeAnimation = () => {
  const canvasRef = useRef<HTMLPreElement>(null);
  const animationRef = useRef<number>(null);

  // Match original Zig dimensions
  const NB_COLS = 206;
  const NB_ROWS = 49;

  // 3D Vector operations
  const rotateAroundX = (
    v: { x: number; y: number; z: number },
    angle: number,
  ) => ({
    x: v.x,
    y: Math.cos(angle) * v.y - Math.sin(angle) * v.z,
    z: Math.sin(angle) * v.y + Math.cos(angle) * v.z,
  });

  const rotateAroundY = (
    v: { x: number; y: number; z: number },
    angle: number,
  ) => ({
    x: Math.cos(angle) * v.x + Math.sin(angle) * v.z,
    y: v.y,
    z: -Math.sin(angle) * v.x + Math.cos(angle) * v.z,
  });

  const rotateAroundZ = (
    v: { x: number; y: number; z: number },
    angle: number,
  ) => ({
    x: Math.cos(angle) * v.x - Math.sin(angle) * v.y,
    y: Math.sin(angle) * v.x + Math.cos(angle) * v.y,
    z: v.z,
  });

  const project = (v: { x: number; y: number; z: number }) => ({
    x: Math.round(v.x / v.z + NB_COLS / 2),
    y: Math.round(v.y / v.z + NB_ROWS / 2),
  });

  const cubeVertices = [
    { x: -1, y: -1, z: -1 }, // 0
    { x: -1, y: 1, z: -1 }, // 1
    { x: 1, y: 1, z: -1 }, // 2
    { x: 1, y: -1, z: -1 }, // 3
    { x: 1, y: 1, z: 1 }, // 4
    { x: 1, y: -1, z: 1 }, // 5
    { x: -1, y: -1, z: 1 }, // 6
    { x: -1, y: 1, z: 1 }, // 7
  ];

  const cubeTriangles = [
    [0, 1, 2],
    [0, 2, 3], // front
    [3, 2, 4],
    [3, 4, 5], // right
    [5, 4, 7],
    [5, 7, 6], // back
    [6, 7, 1],
    [6, 1, 0], // left
    [6, 0, 3],
    [6, 3, 5], // top
    [1, 7, 4],
    [1, 4, 2], // bottom
  ];

  const symbols = "$$**++--@@==";

  // --- Zig-style rasterizer helpers -----------------------------

  const drawScanLine = (
    screen: string[][],
    y: number,
    x0: number,
    x1: number,
    char: string,
  ) => {
    if (y < 0 || y >= NB_ROWS) return;

    let left = x0;
    let right = x1;
    if (left > right) {
      const tmp = left;
      left = right;
      right = tmp;
    }

    left = Math.max(0, left);
    right = Math.min(NB_COLS - 1, right);

    for (let x = left; x <= right; x++) {
      screen[y][x] = char;
    }
  };

  const drawFlatTop = (
    screen: string[][],
    t0: { x: number; y: number },
    t1: { x: number; y: number },
    b: { x: number; y: number },
    char: string,
  ) => {
    let x_b = t0.x;
    let x_e = t1.x;

    const x_inc_0 = (b.x - t0.x) / (b.y - t0.y);
    const x_inc_1 = (b.x - t1.x) / (b.y - t1.y);

    const y_b = Math.trunc(t0.y);
    const y_e = Math.trunc(b.y + 1); // loop is y_b ..< y_e

    for (let y = y_b; y < y_e; y++) {
      drawScanLine(screen, y, Math.round(x_b), Math.round(x_e), char);
      x_b += x_inc_0;
      x_e += x_inc_1;
    }
  };

  const drawFlatBottom = (
    screen: string[][],
    t: { x: number; y: number },
    b0: { x: number; y: number },
    b1: { x: number; y: number },
    char: string,
  ) => {
    let x_b = t.x;
    let x_e = t.x;

    const x_dec_0 = (t.x - b0.x) / (b0.y - t.y);
    const x_dec_1 = (t.x - b1.x) / (b1.y - t.y);

    const y_b = Math.trunc(t.y);
    const y_e = Math.trunc(b0.y + 1); // loop is y_b ..< y_e

    for (let y = y_b; y < y_e; y++) {
      drawScanLine(screen, y, Math.round(x_b), Math.round(x_e), char);
      x_b -= x_dec_0;
      x_e -= x_dec_1;
    }
  };

  const drawTriangle = (
    screen: string[][],
    vec0: { x: number; y: number },
    vec1: { x: number; y: number },
    vec2: { x: number; y: number },
    char: string,
  ) => {
    let v0 = { ...vec0 };
    let v1 = { ...vec1 };
    let v2 = { ...vec2 };

    // Sort by ascending y like the Zig code
    if (v0.y > v1.y) {
      const tmp = v0;
      v0 = v1;
      v1 = tmp;
    }
    if (v1.y > v2.y) {
      const tmp = v2;
      v2 = v1;
      v1 = tmp;
    }
    if (v0.y > v1.y) {
      const tmp = v0;
      v0 = v1;
      v1 = tmp;
    }

    // Handle flat cases
    if (v2.y === v1.y) {
      drawFlatBottom(screen, v0, v1, v2, char);
      return;
    }

    if (v0.y === v1.y) {
      drawFlatTop(screen, v0, v1, v2, char);
      return;
    }

    // General case: split into flat-bottom + flat-top
    const midpoint = {
      x: v0.x + ((v2.x - v0.x) * (v1.y - v0.y)) / (v2.y - v0.y),
      y: v1.y,
    };

    drawFlatBottom(screen, v0, v1, midpoint, char);
    drawFlatTop(screen, v1, midpoint, v2, char);
  };

  // --- Main cube drawing ----------------------------------------

  const drawCube = useCallback(
    (rx: number, ry: number, rz: number) => {
      const screen: string[][] = Array(NB_ROWS)
        .fill(null)
        .map(() => Array(NB_COLS).fill(" "));

      cubeTriangles.forEach((triangle, s) => {
        const transformedVertices = triangle.map((vertexIndex) => {
          let vertex = { ...cubeVertices[vertexIndex] };

          // Rotate
          vertex = rotateAroundX(vertex, rx);
          vertex = rotateAroundY(vertex, ry);
          vertex = rotateAroundZ(vertex, rz);

          // Push into screen (match Zig: +8)
          vertex.z += 8;

          // Scale (match Zig: 60 and x *= 3 * scale)
          const scale = 60;
          vertex.y *= scale;
          vertex.x *= scale * 3;

          return vertex;
        });

        // Back-face culling (same as Zig)
        const v01 = {
          x: transformedVertices[1].x - transformedVertices[0].x,
          y: transformedVertices[1].y - transformedVertices[0].y,
          z: transformedVertices[1].z - transformedVertices[0].z,
        };
        const v02 = {
          x: transformedVertices[2].x - transformedVertices[0].x,
          y: transformedVertices[2].y - transformedVertices[0].y,
          z: transformedVertices[2].z - transformedVertices[0].z,
        };

        const normal = {
          x: v01.y * v02.z - v01.z * v02.y,
          y: v01.z * v02.x - v01.x * v02.z,
          z: v01.x * v02.y - v01.y * v02.x,
        };

        const camera = { x: 0, y: 0, z: 1 };
        const dotProduct =
          camera.x * normal.x + camera.y * normal.y + camera.z * normal.z;

        if (dotProduct >= 0) return;

        // Project to 2D
        const projectedPoints = transformedVertices.map(project);

        // Draw the triangle with the Zig-style rasterizer
        drawTriangle(
          screen,
          projectedPoints[0],
          projectedPoints[1],
          projectedPoints[2],
          symbols[s] || "*",
        );
      });

      return screen.map((row) => row.join("")).join("\n");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    let rx = 0;
    let ry = 0;
    let rz = 0;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      rx = (rx + 0.8 * deltaTime) % (2 * Math.PI);
      ry = (ry + 0.8 * deltaTime) % (2 * Math.PI);
      rz = (rz + 0.8 * deltaTime) % (2 * Math.PI);

      if (canvasRef.current) {
        canvasRef.current.textContent = drawCube(rx, ry, rz);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [drawCube]);

  return (
    <pre
      ref={canvasRef}
      className="text-cyan-400 font-mono text-[4px] xs:text-[5px] sm:text-[6px] md:text-[8px] lg:text-[10px] leading-tight whitespace-pre block mx-hidden"
      style={{
        minWidth: "fit-content",
      }}
    />
  );
};

export default function Lab() {
  const [isLoading, setIsLoading] = useState(true);
  const [isGlitchFading, setIsGlitchFading] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [showTerminal] = useState(true);
  const [currentCommand, setCurrentCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const files = ["hello.txt", "cube.mp4"];
  const MAX_LINES = 100; // Maximum number of lines to keep in memory
  const commands = ["ls", "cat", "help", "clear", "whoami"];

  const getAutoComplete = (input: string) => {
    const parts = input.trim().split(" ");

    if (parts.length === 1) {
      // Autocomplete command
      const matches = commands.filter((cmd) =>
        cmd.startsWith(parts[0].toLowerCase()),
      );
      if (matches.length === 1) {
        return matches[0];
      }
      return input;
    } else if (parts.length === 2 && parts[0].toLowerCase() === "cat") {
      // Autocomplete filename for cat command
      const matches = files.filter((file) =>
        file.startsWith(parts[1].toLowerCase()),
      );
      if (matches.length === 1) {
        return `${parts[0]} ${matches[0]}`;
      }
      return input;
    } else {
      // Autocomplete filenames in general
      const lastPart = parts[parts.length - 1];
      const matches = files.filter((file) =>
        file.startsWith(lastPart.toLowerCase()),
      );
      if (matches.length === 1) {
        return [...parts.slice(0, -1), matches[0]].join(" ");
      }
      return input;
    }
  };

  const addLine = useCallback(
    (line: TerminalLine) => {
      setLines((prev) => {
        const newLines = [...prev, line];

        // Keep only the last MAX_LINES lines to prevent memory issues
        if (newLines.length > MAX_LINES) {
          return newLines.slice(-MAX_LINES);
        }
        return newLines;
      });
    },
    [MAX_LINES],
  );

  useEffect(() => {
    console.log("Lab loading sequence started");

    const fadeTimeout = setTimeout(() => {
      console.log("Starting glitch fade out");
      setIsGlitchFading(true);
    }, 3000);

    const loadingTimeout = setTimeout(() => {
      console.log("Loading complete");
      // Add welcome messages after glitch effect
      addLine({
        type: "system",
        content: "Welcome to Rolando's Lab Terminal",
        timestamp: new Date().toLocaleTimeString(),
      });
      addLine({
        type: "system",
        content: "Type 'help' for available commands",
        timestamp: new Date().toLocaleTimeString(),
      });
      setIsLoading(false);
      setIsGlitchFading(false);
    }, 5200);

    return () => {
      clearTimeout(fadeTimeout);
      clearTimeout(loadingTimeout);
    };
  }, [addLine]);

  useEffect(() => {
    if (!isLoading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  const handleTerminalClick = () => {
    if (inputRef.current && !isLoading) {
      inputRef.current.focus();
    }
  };

  const handleCommand = (command: string) => {
    const cmd = command.trim().toLowerCase();
    const timestamp = new Date().toLocaleTimeString();

    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);

    // Add command line
    addLine({
      type: "command",
      content: `$ ${command}`,
      timestamp,
    });

    setTimeout(() => {
      switch (cmd) {
        case "ls":
        case "ls -la":
        case "dir":
          addLine({
            type: "output",
            content: files.join("  "),
            timestamp,
          });
          break;

        case "help":
          addLine({
            type: "output",
            content: `Available commands:
  ls          - list files
  cat <file>  - display file content
  clear       - clear terminal
  help        - show this help
  whoami      - display user info`,
            timestamp,
          });
          break;

        case "clear":
          setLines([]);
          break;

        case "whoami":
          addLine({
            type: "output",
            content: "rolando@lab:~$ DevOps Engineer & Coffee Enthusiast",
            timestamp,
          });
          break;

        case "cat hello.txt":
          addLine({
            type: "output",
            content: `Hello, World! 👋

Welcome to my digital laboratory.
This is where I experiment with code,
ideas, and the occasional coffee spill.

Keep exploring, and remember:
"The best way to predict the future is to create it."
- Peter Drucker`,
            timestamp,
          });
          break;

        case "cat cube.mp4":
        case "cube.mp4":
          addLine({
            type: "output",
            content: "Playing cube.mp4...",
            timestamp,
          });
          addLine({
            type: "animation",
            content: "cube",
            timestamp,
          });
          break;

        case "":
          break;

        default:
          if (cmd.startsWith("cat ")) {
            const filename = cmd.substring(4).trim();
            addLine({
              type: "output",
              content: `cat: ${filename}: No such file or directory`,
              timestamp,
            });
          } else {
            addLine({
              type: "output",
              content: `Command not found: ${cmd}. Type 'help' for available commands.`,
              timestamp,
            });
          }
      }
    }, 100);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCommand(currentCommand);
      setCurrentCommand("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const autocompleted = getAutoComplete(currentCommand);
      setCurrentCommand(autocompleted);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentCommand(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentCommand("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentCommand(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <main className="bg-black text-green-400 min-h-screen font-mono">
      {/* Full-screen LetterGlitch overlay */}
      {isLoading && (
        <>
          {/* Background overlay for smoother fade */}
          <div
            className={`fixed inset-0 z-99 bg-black transition-opacity duration-2000 ease-out ${
              isGlitchFading ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* Matrix effect */}
          <div
            className={`fixed inset-0 z-100 will-change-transform ${
              isGlitchFading
                ? "animate-[fadeOut_2200ms_cubic-bezier(0.25,0.1,0.25,1)_forwards]"
                : ""
            }`}
            style={{
              opacity: isGlitchFading ? 0 : 1,
              transform: isGlitchFading
                ? "scale(1.25) translateY(-50px) rotate(1deg)"
                : "scale(1) translateY(0) rotate(0deg)",
              filter: isGlitchFading ? "blur(16px)" : "blur(0px)",
              transition: isGlitchFading
                ? "all 2200ms cubic-bezier(0.25,0.1,0.25,1)"
                : "none",
            }}
          >
            <LetterGlitch
              glitchColors={[
                "#22c55e",
                "#10b981",
                "#16a34a",
                "#15803d",
                "#166534",
              ]}
              glitchSpeed={75}
              centerVignette={false}
              outerVignette={false}
              smooth={true}
              characters="ROLANDO_LAB_TERMINAL_LOADING_SYSTEM_MODULES_ONLINE_10110101_ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
            />
          </div>
        </>
      )}

      <Toolbar />
      <div className="pt-36 sm:pt-32 md:pt-[80px] px-2 md:px-4 pb-4 h-screen flex flex-col">
        <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col">
          {showTerminal && (
            <div
              className={`bg-gray-900 border border-gray-700 rounded-lg shadow-2xl flex-1 flex flex-col overflow-hidden cursor-text h-full max-h-[calc(100vh-200px)] sm:max-h-[calc(100vh-180px)] md:max-h-[calc(100vh-120px)] transition-all duration-1000 ease-out ${
                isLoading ? "opacity-30 scale-95" : "opacity-100 scale-100"
              }`}
              onClick={handleTerminalClick}
            >
              {/* Terminal Header */}
              <div className="bg-gray-800 px-2 md:px-4 py-2 border-b border-gray-700 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <div className="flex-1 text-center text-gray-400 text-xs md:text-sm">
                  rolando@lab: ~/terminal
                </div>
              </div>

              {/* Terminal Content */}
              <div
                ref={terminalRef}
                className="flex-1 p-2 md:p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent min-h-0 relative"
              >
                {!isLoading ? (
                  <div className="space-y-1">
                    {lines.map((line, index) => (
                      <div key={index} className="flex">
                        {line.type === "animation" &&
                        line.content === "cube" ? (
                          <div className="w-full overflow-x-hidden">
                            <CubeAnimation />
                          </div>
                        ) : (
                          <div
                            className={
                              line.type === "command"
                                ? "text-white"
                                : line.type === "system"
                                  ? "text-blue-400"
                                  : "text-green-400"
                            }
                          >
                            <pre className="whitespace-pre-wrap font-mono text-xs md:text-sm">
                              {line.content}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Current Input Line */}
                    <div className="flex items-center">
                      <span className="text-white mr-2">$</span>
                      <div className="relative flex items-center flex-1">
                        <span className="text-green-400 font-mono text-xs md:text-sm pointer-events-none">
                          {currentCommand}
                        </span>
                        <span className="text-green-400 animate-pulse font-mono text-xs md:text-sm">
                          █
                        </span>
                        <input
                          ref={inputRef}
                          type="text"
                          value={currentCommand}
                          onChange={(e) => setCurrentCommand(e.target.value)}
                          onKeyDown={handleKeyDown}
                          className="absolute inset-0 bg-transparent border-none outline-none text-transparent caret-transparent w-full"
                          autoComplete="off"
                          spellCheck={false}
                          style={{
                            color: "transparent",
                            backgroundColor: "transparent",
                            border: "none",
                            boxShadow: "none",
                            WebkitAppearance: "none",
                            MozAppearance: "textfield",
                            caretColor: "transparent",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    {/* Empty during loading - matrix effect covers everything */}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Terminal Info */}
          {showTerminal && (
            <div
              className={`mt-2 md:mt-4 text-center text-gray-500 text-xs px-2 transition-all duration-1000 ease-out ${
                isLoading ? "opacity-30" : "opacity-100"
              }`}
            >
              Welcome to the Lab! Try typing &quot;ls&quot; or &quot;help&quot;
              to get started.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
