# ICE Circuit Simulator

A browser-based React quiz app for ICE (Industrial Control & Electronics) circuit math. Generates randomized problems across geometry, trigonometry, and circuit analysis with instant step-by-step answers.

Drop `CircuitSimulator.jsx` into any React project or paste it directly into [StackBlitz](https://stackblitz.com) / [CodeSandbox](https://codesandbox.io) to run immediately.

## Problem Types

| Category | Problems |
|----------|----------|
| Triangle Angles | Solve for missing angle using angle-sum rule |
| Triangle Area | Base × height / 2, industry contexts |
| SohCahToa | Conduit runs, cable trays, ladder angles |
| Pythagorean Theorem | Diagonal cable pulls, impedance phasors |
| Ohm's Law | V = IR, P = VI, random solve for any variable |
| Series Resistance | RT for 2–4 resistors, total current |
| Parallel Resistance | 1/RT formula, branch currents |
| Inductive Reactance | XL = 2πfL, 60Hz industrial context |
| Capacitive Reactance | XC = 1/(2πfC), motor capacitors |
| Impedance (Z) | RL and RC series, phasor triangle |
| AC Power | True power, apparent power, power factor |
| Transformer Ratios | Step-up/step-down voltage and current |
| RLC Resonance | Resonant frequency, net reactance |

## Usage

### In a React Project
```bash
# Copy CircuitSimulator.jsx into your src/ folder
# Import and render it
import CircuitSimulator from './CircuitSimulator'

function App() {
  return <CircuitSimulator />
}
```

### Quick Run (StackBlitz)
1. Go to [stackblitz.com/edit/vitejs-vite-react](https://stackblitz.com/edit/vitejs-vite-react)
2. Replace `App.jsx` content with the contents of `CircuitSimulator.jsx`
3. Hit run

## Features

- Randomized values every time — no two problems are the same
- Hint system — tap to reveal before seeing the full answer
- Numeric answer checking with tolerance (±2%)
- Color-coded categories for quick scanning
- No external dependencies beyond React

## License

MIT
