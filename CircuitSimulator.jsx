import { useState, useEffect, useCallback } from "react";

// ── MATH HELPERS ─────────────────────────────────────────────────────────────
const pi = Math.PI;
const r2 = (n, d = 3) => Math.round(n * 10 ** d) / 10 ** d;
const r1 = (n) => r2(n, 1);
const rnd = (min, max, step = 1) =>
  Math.round((Math.random() * (max - min) + min) / step) * step;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ── QUESTION GENERATORS ───────────────────────────────────────────────────────
const generators = [
  // 1. Triangle angle
  () => {
    const a = rnd(20, 80), b = rnd(20, 80 - a + 10);
    const ans = 180 - a - b;
    return {
      category: "Triangle Angles",
      color: "#17375E",
      question: `A triangle has ∠A = ${a}° and ∠B = ${b}°. What is ∠C?`,
      hint: "∠A + ∠B + ∠C = 180°",
      answer: `∠C = 180° − ${a}° − ${b}° = ${ans}°`,
      numeric: ans,
      unit: "°",
    };
  },
  // 2. Triangle area
  () => {
    const B = rnd(4, 30), H = rnd(3, 20);
    const ans = r1((B * H) / 2);
    return {
      category: "Triangle Area",
      color: "#17375E",
      question: `A triangle has base B = ${B} cm and height H = ${H} cm. What is the area?`,
      hint: "Area = (B × H) / 2",
      answer: `Area = (${B} × ${H}) / 2 = ${ans} cm²`,
      numeric: ans,
      unit: "cm²",
    };
  },
  // 3. Deg → Rad
  () => {
    const deg = rnd(15, 350, 5);
    const ans = r2((pi / 180) * deg);
    return {
      category: "Degrees & Radians",
      color: "#4A235A",
      question: `Convert ${deg}° to radians.`,
      hint: "R = (π / 180) × D",
      answer: `R = (3.14159 / 180) × ${deg} = ${ans} RAD`,
      numeric: ans,
      unit: "RAD",
    };
  },
  // 4. Rad → Deg
  () => {
    const rad = r2(rnd(10, 600) / 100);
    const ans = r1((180 / pi) * rad);
    return {
      category: "Degrees & Radians",
      color: "#4A235A",
      question: `Convert ${rad} radians to degrees.`,
      hint: "D = (180 / π) × R",
      answer: `D = (180 / 3.14159) × ${rad} = ${ans}°`,
      numeric: ans,
      unit: "°",
    };
  },
  // 5. Pythagorean — find c
  () => {
    const a = rnd(3, 25), b = rnd(3, 25);
    const ans = r2(Math.sqrt(a ** 2 + b ** 2));
    return {
      category: "Pythagorean Theorem",
      color: "#1A5C32",
      question: `Right triangle: side a = ${a} m, side b = ${b} m. Find hypotenuse c.`,
      hint: "c = √(a² + b²)",
      answer: `c = √(${a}² + ${b}²) = √(${a**2} + ${b**2}) = √${a**2+b**2} = ${ans} m`,
      numeric: ans,
      unit: "m",
    };
  },
  // 6. Pythagorean — find a leg
  () => {
    const a = rnd(3, 20), b = rnd(3, 20);
    const c = r2(Math.sqrt(a ** 2 + b ** 2));
    const ans = r2(Math.sqrt(c ** 2 - b ** 2));
    return {
      category: "Pythagorean Theorem",
      color: "#1A5C32",
      question: `Right triangle: hypotenuse c = ${c} m, side b = ${b} m. Find side a.`,
      hint: "a = √(c² − b²)",
      answer: `a = √(${c}² − ${b}²) = √(${r2(c**2)} − ${b**2}) = √${r2(c**2-b**2)} ≈ ${ans} m`,
      numeric: ans,
      unit: "m",
    };
  },
  // 7. Sin
  () => {
    const theta = rnd(10, 80);
    const hyp = rnd(5, 30);
    const opp = r2(Math.sin((theta * pi) / 180) * hyp);
    return {
      category: "Sin / Cos / Tan",
      color: "#7B3F00",
      question: `Right triangle: θ = ${theta}°, Hypotenuse = ${hyp} m. Find the Opposite side.`,
      hint: "Sin θ = Opp / Hyp  →  Opp = Sin θ × Hyp",
      answer: `Opp = Sin(${theta}°) × ${hyp} = ${r2(Math.sin((theta*pi)/180))} × ${hyp} = ${opp} m`,
      numeric: opp,
      unit: "m",
    };
  },
  // 8. Cos
  () => {
    const theta = rnd(10, 80);
    const hyp = rnd(5, 30);
    const adj = r2(Math.cos((theta * pi) / 180) * hyp);
    return {
      category: "Sin / Cos / Tan",
      color: "#7B3F00",
      question: `Right triangle: θ = ${theta}°, Hypotenuse = ${hyp} m. Find the Adjacent side.`,
      hint: "Cos θ = Adj / Hyp  →  Adj = Cos θ × Hyp",
      answer: `Adj = Cos(${theta}°) × ${hyp} = ${r2(Math.cos((theta*pi)/180))} × ${hyp} = ${adj} m`,
      numeric: adj,
      unit: "m",
    };
  },
  // 9. Tan
  () => {
    const theta = rnd(10, 75);
    const adj = rnd(3, 20);
    const opp = r2(Math.tan((theta * pi) / 180) * adj);
    return {
      category: "Sin / Cos / Tan",
      color: "#7B3F00",
      question: `Right triangle: θ = ${theta}°, Adjacent = ${adj} m. Find the Opposite side.`,
      hint: "Tan θ = Opp / Adj  →  Opp = Tan θ × Adj",
      answer: `Opp = Tan(${theta}°) × ${adj} = ${r2(Math.tan((theta*pi)/180))} × ${adj} = ${opp} m`,
      numeric: opp,
      unit: "m",
    };
  },
  // 10. AC Voltage — Vpp → Vrms
  () => {
    const vpp = rnd(10, 500, 5);
    const vp = r2(vpp * 0.5);
    const vrms = r2(vp * 0.707);
    return {
      category: "AC Voltage",
      color: "#4A235A",
      question: `An AC source has Vpp = ${vpp} V. Calculate Vp and Vrms.`,
      hint: "Vp = Vpp × 0.5    Vrms = Vp × 0.707",
      answer: `Vp = ${vpp} × 0.5 = ${vp} V    Vrms = ${vp} × 0.707 = ${vrms} V`,
      numeric: vrms,
      unit: "V (Vrms)",
    };
  },
  // 11. AC Voltage — Vrms → Vp, Vpp, Vavg
  () => {
    const vrms = rnd(10, 400, 5);
    const vp = r2(vrms * 1.414);
    const vpp = r2(vp * 2);
    const vavg = r2(vp * 0.637);
    return {
      category: "AC Voltage",
      color: "#4A235A",
      question: `An AC source has Vrms = ${vrms} V. Find Vp, Vpp, and Vavg.`,
      hint: "Vp=Vrms×1.414   Vpp=Vp×2   Vavg=Vp×0.637",
      answer: `Vp=${vp}V   Vpp=${vpp}V   Vavg=${vavg}V`,
      numeric: vp,
      unit: "V (Vp)",
    };
  },
  // 12. XC
  () => {
    const f = pick([60, 120, 180, 240, 300, 400, 500, 1000]);
    const C_uf = r2(rnd(10, 2000) / 100);
    const C = C_uf * 1e-6;
    const ans = r2(1 / (2 * pi * f * C));
    return {
      category: "Capacitive Reactance",
      color: "#7B0000",
      question: `Calculate XC for a capacitor of C = ${C_uf} µF at f = ${f} Hz.`,
      hint: "XC = 1 / (2π × f × C)   [Convert µF → F: × 10⁻⁶]",
      answer: `XC = 1 / (2π × ${f} × ${C_uf}×10⁻⁶) = ${ans} Ω`,
      numeric: ans,
      unit: "Ω",
    };
  },
  // 13. XL
  () => {
    const f = pick([50, 60, 100, 150, 200, 400, 1000]);
    const L_mH = rnd(10, 2000, 10);
    const L = L_mH * 1e-3;
    const ans = r2(2 * pi * f * L);
    return {
      category: "Inductive Reactance",
      color: "#0B3D0B",
      question: `Calculate XL for an inductor of L = ${L_mH} mH at f = ${f} Hz.`,
      hint: "XL = 2π × f × L   [Convert mH → H: × 10⁻³]",
      answer: `XL = 2π × ${f} × ${L_mH}×10⁻³ = ${ans} Ω`,
      numeric: ans,
      unit: "Ω",
    };
  },
  // 14. RC Series — full solve
  () => {
    const f = pick([60, 120, 180, 240, 300]);
    const C_uf = r2(rnd(50, 500) / 100);
    const R = pick([100, 220, 330, 470, 680, 1000, 1500]);
    const VS = r2(rnd(20, 150) / 10);
    const XC = r2(1 / (2 * pi * f * C_uf * 1e-6));
    const Z = r2(Math.sqrt(XC ** 2 + R ** 2));
    const IT = r2((VS / Z) * 1000);
    const theta = r2(Math.atan(-XC / R) * (180 / pi));
    const VR = r2((IT * 1e-3) * R);
    const VC = r2((IT * 1e-3) * XC);
    const PT = r2(IT * 1e-3 * VR * 1000);
    const PA = r2(IT * 1e-3 * VS * 1000);
    return {
      category: "RC Series Circuit",
      color: "#4B0082",
      question: `RC Series: VS = ${VS}V, f = ${f}Hz, C = ${C_uf}µF, R = ${R}Ω.\nFind: XC, Z, IT, θ, VR, VC, PT, PA`,
      hint: "XC=1/(2πfC)  Z=√(XC²+R²)  IT=VS/Z  θ=arctan(-XC/R)  VR=IT×R  VC=IT×XC  PT=IR×VR  PA=IS×VS",
      answer: `XC=${XC}Ω  Z=${Z}Ω  IT=${IT}mA  θ=${theta}°\nVR=${VR}V  VC=${VC}V  PT=${PT}mW  PA=${PA}mVA`,
      numeric: Z,
      unit: "Ω (Z)",
    };
  },
  // 15. RL Series — full solve
  () => {
    const f = pick([50, 60, 100, 150, 200]);
    const L_mH = rnd(200, 2000, 100);
    const R = pick([220, 330, 470, 680, 1000, 1500]);
    const VS = r2(rnd(15, 120) / 10);
    const XL = r2(2 * pi * f * L_mH * 1e-3);
    const Z = r2(Math.sqrt(XL ** 2 + R ** 2));
    const IT = r2((VS / Z) * 1000);
    const theta = r2(Math.atan(XL / R) * (180 / pi));
    const VR = r2(IT * 1e-3 * R);
    const VL = r2(IT * 1e-3 * XL);
    const PT = r2(IT * 1e-3 * VR * 1000);
    const PA = r2(IT * 1e-3 * VS * 1000);
    return {
      category: "RL Series Circuit",
      color: "#1A5C32",
      question: `RL Series: VS = ${VS}V, f = ${f}Hz, L = ${L_mH}mH, R = ${R}Ω.\nFind: XL, Z, IT, θ, VR, VL, PT, PA`,
      hint: "XL=2πfL  Z=√(XL²+R²)  IT=VS/Z  θ=arctan(XL/R)  VR=IT×R  VL=IT×XL  PT=IR×VR  PA=IS×VS",
      answer: `XL=${XL}Ω  Z=${Z}Ω  IT=${IT}mA  θ=${theta}°\nVR=${VR}V  VL=${VL}V  PT=${PT}mW  PA=${PA}mVA`,
      numeric: Z,
      unit: "Ω (Z)",
    };
  },
  // 16. RC Parallel
  () => {
    const f = pick([60, 120, 180, 240, 300]);
    const C_uf = r2(rnd(50, 500) / 100);
    const R = pick([330, 470, 680, 1000, 1500]);
    const VS = r2(rnd(15, 80) / 10);
    const XC = r2(1 / (2 * pi * f * C_uf * 1e-6));
    const IR = r2((VS / R) * 1000);
    const IC = r2((VS / XC) * 1000);
    const IT = r2(Math.sqrt(IC ** 2 + IR ** 2));
    const Z = r2(VS / (IT * 1e-3));
    const theta = r2(Math.atan(IC / IR) * (180 / pi));
    const PT = r2(IR * 1e-3 * VS * 1000);
    const PA = r2(IT * 1e-3 * VS * 1000);
    return {
      category: "RC Parallel Circuit",
      color: "#4B0082",
      question: `RC Parallel: VS = ${VS}V, f = ${f}Hz, C = ${C_uf}µF, R = ${R}Ω.\nFind: XC, IR, IC, IT, Z, θ, PT, PA`,
      hint: "XC=1/(2πfC)  IR=VS/R  IC=VS/XC  IT=√(IC²+IR²)  Z=VS/IT  θ=arctan(IC/IR)  PT=IR×VR  PA=IS×VS",
      answer: `XC=${XC}Ω  IR=${IR}mA  IC=${IC}mA\nIT=${IT}mA  Z=${Z}Ω  θ=${theta}°\nPT=${PT}mW  PA=${PA}mVA`,
      numeric: IT,
      unit: "mA (IT)",
    };
  },
  // 17. RL Parallel
  () => {
    const f = pick([50, 60, 100, 150]);
    const L_mH = rnd(300, 3000, 100);
    const R = pick([220, 330, 470, 680, 1000]);
    const VS = r2(rnd(15, 80) / 10);
    const XL = r2(2 * pi * f * L_mH * 1e-3);
    const IR = r2((VS / R) * 1000);
    const IL = r2((VS / XL) * 1000);
    const IT = r2(Math.sqrt(IL ** 2 + IR ** 2));
    const Z = r2(VS / (IT * 1e-3));
    const theta = r2(Math.atan(-IL / IR) * (180 / pi));
    const PT = r2(IR * 1e-3 * VS * 1000);
    const PA = r2(IT * 1e-3 * VS * 1000);
    return {
      category: "RL Parallel Circuit",
      color: "#1A5C32",
      question: `RL Parallel: VS = ${VS}V, f = ${f}Hz, L = ${L_mH}mH, R = ${R}Ω.\nFind: XL, IR, IL, IT, Z, θ, PT, PA`,
      hint: "XL=2πfL  IR=VS/R  IL=VS/XL  IT=√(IL²+IR²)  Z=VS/IT  θ=arctan(-IL/IR)  PT=IR×VR  PA=IS×VS",
      answer: `XL=${XL}Ω  IR=${IR}mA  IL=${IL}mA\nIT=${IT}mA  Z=${Z}Ω  θ=${theta}°\nPT=${PT}mW  PA=${PA}mVA`,
      numeric: IT,
      unit: "mA (IT)",
    };
  },
  // 18. Capacitors in Series
  () => {
    const c1 = rnd(10, 200, 5), c2 = rnd(10, 200, 5);
    const ans = r2((c1 * c2) / (c1 + c2));
    return {
      category: "Capacitors in Series",
      color: "#7B0000",
      question: `Two capacitors in series: C1 = ${c1} µF, C2 = ${c2} µF. Find CT.`,
      hint: "CT = (C1 × C2) / (C1 + C2)  [product over sum]",
      answer: `CT = (${c1} × ${c2}) / (${c1} + ${c2}) = ${c1*c2} / ${c1+c2} = ${ans} µF`,
      numeric: ans,
      unit: "µF",
    };
  },
  // 19. Capacitors in Parallel
  () => {
    const c1 = rnd(10, 300, 5), c2 = rnd(10, 300, 5), c3 = rnd(10, 150, 5);
    const ans = c1 + c2 + c3;
    return {
      category: "Capacitors in Parallel",
      color: "#7B0000",
      question: `Three capacitors in parallel: C1 = ${c1} µF, C2 = ${c2} µF, C3 = ${c3} µF. Find CT.`,
      hint: "CT = C1 + C2 + C3",
      answer: `CT = ${c1} + ${c2} + ${c3} = ${ans} µF`,
      numeric: ans,
      unit: "µF",
    };
  },
  // 20. Inductors in Series
  () => {
    const l1 = rnd(10, 500, 10), l2 = rnd(10, 500, 10), l3 = rnd(10, 300, 10);
    const ans = l1 + l2 + l3;
    return {
      category: "Inductors in Series",
      color: "#0B3D0B",
      question: `Three inductors in series: L1 = ${l1} mH, L2 = ${l2} mH, L3 = ${l3} mH. Find LT.`,
      hint: "LT = L1 + L2 + L3",
      answer: `LT = ${l1} + ${l2} + ${l3} = ${ans} mH`,
      numeric: ans,
      unit: "mH",
    };
  },
  // 21. Inductors in Parallel
  () => {
    const l1 = rnd(20, 300, 10), l2 = rnd(20, 300, 10);
    const ans = r2((l1 * l2) / (l1 + l2));
    return {
      category: "Inductors in Parallel",
      color: "#0B3D0B",
      question: `Two inductors in parallel: L1 = ${l1} mH, L2 = ${l2} mH. Find LT.`,
      hint: "LT = (L1 × L2) / (L1 + L2)",
      answer: `LT = (${l1} × ${l2}) / (${l1} + ${l2}) = ${l1*l2} / ${l1+l2} = ${ans} mH`,
      numeric: ans,
      unit: "mH",
    };
  },
  // 22. Resonant frequency
  () => {
    const L_mH = rnd(50, 1000, 50);
    const C_uf = r2(rnd(10, 500) / 100);
    const L = L_mH * 1e-3, C = C_uf * 1e-6;
    const ans = r2(1 / (2 * pi * Math.sqrt(L * C)));
    return {
      category: "Resonant Frequency",
      color: "#1F4E79",
      question: `Find the resonant frequency for L = ${L_mH} mH and C = ${C_uf} µF.`,
      hint: "fr = 1 / (2π × √(L × C))",
      answer: `fr = 1 / (2π × √(${L_mH}×10⁻³ × ${C_uf}×10⁻⁶)) = ${ans} Hz`,
      numeric: ans,
      unit: "Hz",
    };
  },
];

// ── GENERATE A SHUFFLED TEST ─────────────────────────────────────────────────
function generateTest(count = 15) {
  const shuffled = [...generators].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((gen, i) => ({ id: i, ...gen() }));
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function SimTest() {
  const [questions, setQuestions] = useState([]);
  const [revealed, setRevealed] = useState({});
  const [hints, setHints] = useState({});
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [score, setScore] = useState(null);
  const [screen, setScreen] = useState("home"); // home | test | results
  const [qCount, setQCount] = useState(10);
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const startTest = () => {
    setQuestions(generateTest(qCount));
    setRevealed({});
    setHints({});
    setAnswers({});
    setSubmitted({});
    setScore(null);
    setTimer(0);
    setTimerActive(true);
    setScreen("test");
  };

  const toggleReveal = (id) =>
    setRevealed((r) => ({ ...r, [id]: !r[id] }));
  const toggleHint = (id) =>
    setHints((h) => ({ ...h, [id]: !h[id] }));

  const submitAll = () => {
    setTimerActive(false);
    let correct = 0;
    const sub = {};
    questions.forEach((q) => {
      const userVal = parseFloat((answers[q.id] || "").replace(/[^\d.-]/g, ""));
      const isClose = !isNaN(userVal) && Math.abs(userVal - q.numeric) / q.numeric < 0.02;
      sub[q.id] = isClose;
      if (isClose) correct++;
    });
    setSubmitted(sub);
    setScore(correct);
    setScreen("results");
  };

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  // ── HOME SCREEN ─────────────────────────────────────────────────────────────
  if (screen === "home") {
    return (
      <div style={styles.bg}>
        <div style={styles.homeCard}>
          <div style={styles.logo}>⚡</div>
          <h1 style={styles.homeTitle}>AC CIRCUITS<br /><span style={styles.homeSubtitle}>Practice Simulation Test</span></h1>
          <p style={styles.homeDesc}>
            Randomized problems covering every formula from your sheet:<br />
            Trig · Pythagorean · AC Voltage · RC · RL · RLC · Resonance · C & L Combos
          </p>
          <div style={styles.countRow}>
            <span style={styles.countLabel}>Number of Questions:</span>
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => setQCount(n)}
                style={{ ...styles.countBtn, ...(qCount === n ? styles.countBtnActive : {}) }}
              >
                {n}
              </button>
            ))}
          </div>
          <button onClick={startTest} style={styles.startBtn}>
            START TEST →
          </button>
          <p style={styles.homeNote}>Questions are randomly generated — new values every time.</p>
        </div>
      </div>
    );
  }

  // ── RESULTS SCREEN ──────────────────────────────────────────────────────────
  if (screen === "results") {
    const pct = Math.round((score / questions.length) * 100);
    const grade = pct >= 90 ? "A" : pct >= 80 ? "B" : pct >= 70 ? "C" : pct >= 60 ? "D" : "F";
    const gradeColor = pct >= 80 ? "#22c55e" : pct >= 60 ? "#f59e0b" : "#ef4444";
    return (
      <div style={styles.bg}>
        <div style={styles.resultsCard}>
          <div style={{ fontSize: 56 }}>{pct >= 70 ? "🎓" : "📚"}</div>
          <h2 style={styles.resultsTitle}>Test Complete</h2>
          <div style={{ ...styles.gradeCircle, borderColor: gradeColor }}>
            <span style={{ ...styles.gradeLetter, color: gradeColor }}>{grade}</span>
            <span style={styles.gradePct}>{pct}%</span>
          </div>
          <p style={styles.scoreText}>
            {score} / {questions.length} correct — Time: {formatTime(timer)}
          </p>
          <div style={styles.reviewList}>
            {questions.map((q, i) => (
              <div key={q.id} style={{ ...styles.reviewItem, borderLeft: `4px solid ${submitted[q.id] ? "#22c55e" : "#ef4444"}` }}>
                <span style={{ color: submitted[q.id] ? "#22c55e" : "#ef4444", fontWeight: 700, marginRight: 8 }}>
                  {submitted[q.id] ? "✓" : "✗"}
                </span>
                <span style={{ fontSize: 12, color: "#aaa" }}>Q{i + 1} [{q.category}]</span>
                {!submitted[q.id] && (
                  <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 4 }}>
                    Answer: {q.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button onClick={startTest} style={styles.startBtn}>RETRY →</button>
            <button onClick={() => setScreen("home")} style={styles.outlineBtn}>HOME</button>
          </div>
        </div>
      </div>
    );
  }

  // ── TEST SCREEN ─────────────────────────────────────────────────────────────
  return (
    <div style={styles.bg}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.headerTitle}>⚡ AC Circuits Practice Test</span>
        <span style={styles.timerBadge}>⏱ {formatTime(timer)}</span>
        <span style={styles.progressBadge}>{questions.length} Questions</span>
        <button onClick={submitAll} style={styles.submitBtn}>SUBMIT ALL</button>
      </div>

      <div style={styles.testGrid}>
        {questions.map((q, i) => (
          <div key={q.id} style={styles.card}>
            {/* Card header */}
            <div style={{ ...styles.cardHeader, background: q.color }}>
              <span style={styles.qNum}>Q{i + 1}</span>
              <span style={styles.catLabel}>{q.category}</span>
            </div>

            {/* Question */}
            <div style={styles.questionText}>
              {q.question.split("\n").map((line, li) => (
                <div key={li}>{line}</div>
              ))}
            </div>

            {/* Answer input */}
            <div style={styles.inputRow}>
              <input
                type="text"
                placeholder={`Your answer (${q.unit})`}
                value={answers[q.id] || ""}
                onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                style={styles.input}
              />
            </div>

            {/* Hint */}
            {hints[q.id] && (
              <div style={styles.hintBox}>
                💡 <strong>Hint:</strong> {q.hint}
              </div>
            )}

            {/* Answer reveal */}
            {revealed[q.id] && (
              <div style={styles.answerBox}>
                {q.answer.split("\n").map((line, li) => (
                  <div key={li} style={{ fontFamily: "monospace", fontSize: 12 }}>{line}</div>
                ))}
              </div>
            )}

            {/* Buttons */}
            <div style={styles.cardBtns}>
              <button onClick={() => toggleHint(q.id)} style={styles.hintBtn}>
                {hints[q.id] ? "Hide Hint" : "Hint"}
              </button>
              <button onClick={() => toggleReveal(q.id)} style={styles.revealBtn}>
                {revealed[q.id] ? "Hide Answer" : "Show Answer"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Sticky footer */}
      <div style={styles.footer}>
        <button onClick={submitAll} style={styles.submitBtn}>
          ✓ SUBMIT & GRADE TEST
        </button>
        <button onClick={() => { setScreen("home"); setTimerActive(false); }} style={styles.outlineBtn}>
          ← NEW TEST
        </button>
      </div>
    </div>
  );
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const styles = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0e1a 0%, #0d1b2a 50%, #0a0e1a 100%)",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    color: "#e2e8f0",
    padding: "0 0 80px 0",
  },
  homeCard: {
    maxWidth: 560,
    margin: "0 auto",
    padding: "60px 40px",
    textAlign: "center",
  },
  logo: { fontSize: 64, marginBottom: 16 },
  homeTitle: {
    fontSize: 36,
    fontWeight: 900,
    color: "#fff",
    lineHeight: 1.1,
    marginBottom: 8,
    letterSpacing: "-1px",
  },
  homeSubtitle: { fontSize: 18, color: "#60a5fa", fontWeight: 400 },
  homeDesc: { color: "#94a3b8", lineHeight: 1.7, marginBottom: 32, fontSize: 14 },
  countRow: { display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 28 },
  countLabel: { color: "#94a3b8", fontSize: 13 },
  countBtn: {
    padding: "8px 18px", borderRadius: 8, border: "2px solid #334155",
    background: "transparent", color: "#94a3b8", cursor: "pointer", fontSize: 14, fontWeight: 600,
  },
  countBtnActive: { borderColor: "#3b82f6", background: "#1e3a5f", color: "#60a5fa" },
  startBtn: {
    padding: "14px 40px", borderRadius: 10, border: "none",
    background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
    color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer",
    letterSpacing: "1px", boxShadow: "0 4px 20px rgba(59,130,246,0.4)",
  },
  homeNote: { color: "#475569", fontSize: 12, marginTop: 20 },
  header: {
    position: "sticky", top: 0, zIndex: 100,
    display: "flex", alignItems: "center", gap: 12,
    padding: "12px 24px",
    background: "rgba(10,14,26,0.95)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid #1e293b",
  },
  headerTitle: { flex: 1, fontWeight: 800, fontSize: 15, color: "#60a5fa" },
  timerBadge: {
    padding: "4px 12px", borderRadius: 20, background: "#1e293b",
    color: "#f59e0b", fontSize: 13, fontWeight: 700,
  },
  progressBadge: {
    padding: "4px 12px", borderRadius: 20, background: "#1e293b",
    color: "#94a3b8", fontSize: 12,
  },
  submitBtn: {
    padding: "8px 20px", borderRadius: 8, border: "none",
    background: "linear-gradient(135deg, #16a34a, #22c55e)",
    color: "#fff", fontSize: 13, fontWeight: 800, cursor: "pointer",
  },
  outlineBtn: {
    padding: "8px 20px", borderRadius: 8, border: "2px solid #334155",
    background: "transparent", color: "#94a3b8", fontSize: 13, fontWeight: 700, cursor: "pointer",
  },
  testGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: 16,
    padding: "20px 20px 20px 20px",
    maxWidth: 1400,
    margin: "0 auto",
  },
  card: {
    background: "#0f172a",
    borderRadius: 12,
    border: "1px solid #1e293b",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  cardHeader: {
    display: "flex", alignItems: "center", gap: 10,
    padding: "8px 14px",
  },
  qNum: {
    background: "rgba(0,0,0,0.3)", borderRadius: 6,
    padding: "2px 8px", fontSize: 11, fontWeight: 900, color: "#fff",
  },
  catLabel: { fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.85)", letterSpacing: "0.5px" },
  questionText: {
    padding: "14px 14px 8px",
    fontSize: 13, lineHeight: 1.6, color: "#cbd5e1",
    flex: 1,
  },
  inputRow: { padding: "0 14px 10px" },
  input: {
    width: "100%", padding: "8px 12px", borderRadius: 8,
    border: "1px solid #334155", background: "#1e293b",
    color: "#e2e8f0", fontSize: 13, outline: "none",
    boxSizing: "border-box",
  },
  hintBox: {
    margin: "0 14px 10px",
    padding: "8px 12px", borderRadius: 8,
    background: "#1c1a00", border: "1px solid #854d0e",
    color: "#fef08a", fontSize: 11, lineHeight: 1.5,
  },
  answerBox: {
    margin: "0 14px 10px",
    padding: "10px 12px", borderRadius: 8,
    background: "#001a0e", border: "1px solid #166534",
    color: "#86efac", fontSize: 11, lineHeight: 1.7,
  },
  cardBtns: {
    display: "flex", gap: 8, padding: "0 14px 14px",
  },
  hintBtn: {
    flex: 1, padding: "6px", borderRadius: 7,
    border: "1px solid #854d0e", background: "transparent",
    color: "#f59e0b", fontSize: 11, fontWeight: 700, cursor: "pointer",
  },
  revealBtn: {
    flex: 1, padding: "6px", borderRadius: 7,
    border: "1px solid #166534", background: "transparent",
    color: "#22c55e", fontSize: 11, fontWeight: 700, cursor: "pointer",
  },
  // Results
  resultsCard: {
    maxWidth: 560, margin: "0 auto", padding: "50px 32px",
    textAlign: "center",
  },
  resultsTitle: { fontSize: 28, fontWeight: 900, color: "#fff", marginBottom: 20 },
  gradeCircle: {
    display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    width: 110, height: 110, borderRadius: "50%", border: "4px solid",
    margin: "0 auto 16px", gap: 2,
  },
  gradeLetter: { fontSize: 40, fontWeight: 900, lineHeight: 1 },
  gradePct: { fontSize: 14, color: "#94a3b8" },
  scoreText: { color: "#94a3b8", marginBottom: 24, fontSize: 14 },
  reviewList: {
    maxHeight: 320, overflowY: "auto", textAlign: "left",
    background: "#0f172a", borderRadius: 10, padding: 16,
    display: "flex", flexDirection: "column", gap: 8,
  },
  reviewItem: {
    paddingLeft: 12, paddingTop: 4, paddingBottom: 4,
    fontSize: 12, color: "#cbd5e1",
  },
  footer: {
    position: "fixed", bottom: 0, left: 0, right: 0,
    display: "flex", justifyContent: "center", gap: 12,
    padding: "14px 20px",
    background: "rgba(10,14,26,0.97)",
    borderTop: "1px solid #1e293b",
  },
};
