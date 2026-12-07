/** Simple grid mission engine for Mission 1 */

export type Direction = 0 | 1 | 2 | 3; // 0=up, 1=right, 2=down, 3=left

export interface Mission1State {
  x: number;
  y: number;
  dir: Direction;
  starsCollected: number;
  starPositions: { x: number; y: number }[];
  message: string;
  success: boolean;
  running: boolean;
}

export const GRID_SIZE = 5;

export function createMission1State(): Mission1State {
  return {
    x: 2,
    y: 4,
    dir: 0,
    starsCollected: 0,
    starPositions: [{ x: 2, y: 1 }],
    message: "Move to the star and collect it!",
    success: false,
    running: false,
  };
}

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];

export function moveForward(state: Mission1State): Mission1State {
  const nx = state.x + DX[state.dir];
  const ny = state.y + DY[state.dir];
  if (nx < 0 || nx >= GRID_SIZE || ny < 0 || ny >= GRID_SIZE) {
    return { ...state, message: "Oops! Can't go outside the map." };
  }
  return { ...state, x: nx, y: ny, message: "Moved forward!" };
}

export function turnLeft(state: Mission1State): Mission1State {
  const dir = ((state.dir + 3) % 4) as Direction;
  return { ...state, dir, message: "Turned left!" };
}

export function turnRight(state: Mission1State): Mission1State {
  const dir = ((state.dir + 1) % 4) as Direction;
  return { ...state, dir, message: "Turned right!" };
}

export function collectStar(state: Mission1State): Mission1State {
  const onStar = state.starPositions.some(
    (s) => s.x === state.x && s.y === state.y
  );
  if (!onStar) {
    return { ...state, message: "No star here. Move onto the star first!" };
  }
  const remaining = state.starPositions.filter(
    (s) => !(s.x === state.x && s.y === state.y)
  );
  const starsCollected = state.starsCollected + 1;
  const success = remaining.length === 0;
  return {
    ...state,
    starPositions: remaining,
    starsCollected,
    success,
    message: success
      ? "Amazing! You collected the star! 🌟"
      : "Star collected! Keep going!",
  };
}

export function createRuntime(
  getState: () => Mission1State,
  setState: (s: Mission1State) => void,
  delayMs = 450
) {
  const wait = () => new Promise((r) => setTimeout(r, delayMs));

  return {
    async moveForward() {
      const next = moveForward(getState());
      setState(next);
      await wait();
    },
    async turnLeft() {
      const next = turnLeft(getState());
      setState(next);
      await wait();
    },
    async turnRight() {
      const next = turnRight(getState());
      setState(next);
      await wait();
    },
    async collectStar() {
      const next = collectStar(getState());
      setState(next);
      await wait();
    },
  };
}
