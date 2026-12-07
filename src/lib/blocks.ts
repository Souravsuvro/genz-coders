import * as Blockly from "blockly/core";
import { javascriptGenerator } from "blockly/javascript";

/** Register custom blocks for GENZ CODERS missions */
export function registerBlocks() {
  Blockly.Blocks["move_forward"] = {
    init: function () {
      this.appendDummyInput().appendField("Move Forward");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(210);
      this.setTooltip("Move the Critter one step forward");
    },
  };
  javascriptGenerator.forBlock["move_forward"] = function () {
    return "await moveForward();\n";
  };

  Blockly.Blocks["turn_left"] = {
    init: function () {
      this.appendDummyInput().appendField("Turn Left");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(260);
      this.setTooltip("Turn the Critter to the left");
    },
  };
  javascriptGenerator.forBlock["turn_left"] = function () {
    return "await turnLeft();\n";
  };

  Blockly.Blocks["turn_right"] = {
    init: function () {
      this.appendDummyInput().appendField("Turn Right");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(260);
      this.setTooltip("Turn the Critter to the right");
    },
  };
  javascriptGenerator.forBlock["turn_right"] = function () {
    return "await turnRight();\n";
  };

  Blockly.Blocks["collect_star"] = {
    init: function () {
      this.appendDummyInput().appendField("Collect Star ⭐");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(45);
      this.setTooltip("Collect a star if you are standing on it");
    },
  };
  javascriptGenerator.forBlock["collect_star"] = function () {
    return "await collectStar();\n";
  };

  Blockly.Blocks["repeat_times"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Repeat")
        .appendField(new Blockly.FieldNumber(2, 1, 10), "TIMES")
        .appendField("times");
      this.appendStatementInput("DO").appendField("do");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(120);
      this.setTooltip("Repeat the blocks inside a number of times");
    },
  };
  javascriptGenerator.forBlock["repeat_times"] = function (block) {
    const times = Number(block.getFieldValue("TIMES")) || 1;
    const branch = javascriptGenerator.statementToCode(block, "DO");
    return `for (let i = 0; i < ${times}; i++) {\n${branch}}\n`;
  };
}

export const MISSION_1_TOOLBOX = {
  kind: "flyoutToolbox",
  contents: [
    { kind: "block", type: "move_forward" },
    { kind: "block", type: "turn_left" },
    { kind: "block", type: "turn_right" },
    { kind: "block", type: "collect_star" },
  ],
};

export const MISSION_LOOP_TOOLBOX = {
  kind: "flyoutToolbox",
  contents: [
    { kind: "block", type: "move_forward" },
    { kind: "block", type: "turn_left" },
    { kind: "block", type: "turn_right" },
    { kind: "block", type: "collect_star" },
    { kind: "block", type: "repeat_times" },
  ],
};
