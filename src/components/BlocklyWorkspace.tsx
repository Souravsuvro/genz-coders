"use client";

import { useEffect, useRef } from "react";
import * as Blockly from "blockly/core";
import { javascriptGenerator } from "blockly/javascript";
import "blockly/blocks";
import { registerBlocks, MISSION_1_TOOLBOX } from "@/lib/blocks";

interface Props {
  onWorkspaceReady?: (workspace: Blockly.WorkspaceSvg) => void;
  toolbox?: object;
  className?: string;
}

export default function BlocklyWorkspace({
  onWorkspaceReady,
  toolbox = MISSION_1_TOOLBOX,
  className = "",
}: Props) {
  const blocklyDiv = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);

  useEffect(() => {
    if (!blocklyDiv.current || workspaceRef.current) return;

    registerBlocks();

    const workspace = Blockly.inject(blocklyDiv.current, {
      toolbox,
      renderer: "zelos",
      theme: Blockly.Theme.defineTheme("genz", {
        name: "genz",
        base: Blockly.Themes.Classic,
        componentStyles: {
          workspaceBackgroundColour: "#f8fafc",
          toolboxBackgroundColour: "#f1f5f9",
          toolboxForegroundColour: "#334155",
          flyoutBackgroundColour: "#e2e8f0",
          flyoutForegroundColour: "#334155",
          flyoutOpacity: 0.95,
          scrollbarColour: "#94a3b8",
          insertionMarkerColour: "#8b5cf6",
          insertionMarkerOpacity: 0.4,
        },
        fontStyle: {
          family: "Nunito, system-ui, sans-serif",
          weight: "600",
          size: 14,
        },
      }),
      grid: {
        spacing: 24,
        length: 3,
        colour: "#e2e8f0",
        snap: true,
      },
      zoom: {
        controls: true,
        wheel: true,
        startScale: 1.0,
        maxScale: 1.4,
        minScale: 0.6,
      },
      trashcan: true,
      move: {
        scrollbars: true,
        drag: true,
        wheel: true,
      },
    });

    workspaceRef.current = workspace;
    onWorkspaceReady?.(workspace);

    return () => {
      workspace.dispose();
      workspaceRef.current = null;
    };
  }, [toolbox, onWorkspaceReady]);

  return (
    <div
      ref={blocklyDiv}
      className={`h-full w-full min-h-[280px] rounded-2xl overflow-hidden ${className}`}
    />
  );
}

export function generateCode(workspace: Blockly.WorkspaceSvg): string {
  return javascriptGenerator.workspaceToCode(workspace);
}
