import { Fragment, useEffect, useMemo, useRef, useState, type ChangeEvent, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { ACC, AK, AKN, AU, CG, CO, CT, CV, CVF, D, DU, EN, EX, EXFR, FRC, GEO, IP, P, SCH, TB, TXU, WAB } from "./data";
import { useGrokTheme } from "./theme";
const PER = 25;
const FIRST = ["Preliminary", "Basic Studies", "Complementary Studies", "Capstone"];

type Grp = [string, string, string[], string, string];
type Course = {
  id: number;
  school: string;
  acc: string;
  country: string;
  cat: string;
  cats: string[];
  codeList: string[];
  groups: Grp[];
  code: string;
  title: string;
  desc: string;
  credits: string;
  len: string;
  tb: string;
  url: string;
  durl: string;
  status: string;
  perm: boolean;
  enrol: string;
  geo: number;
  aurl: string;
  ipYes: boolean;
  ipText: string;
  caveat: string;
  level: string;
  fr: boolean;
  hay: string;
};

type Opt = { value: string; label: string };

const COUNTRIES = ["Canada", "USA", "UK", "Australia", "New Zealand", "Other Country"];
const COUNTRIES_FR: Record<string, string> = { Canada: "Canada", USA: "États-Unis", UK: "Royaume-Uni", Australia: "Australie", "New Zealand": "Nouvelle-Zélande", "Other Country": "Autre pays" };
const OTHER_FR: Record<string, string> = { Canada: "Canada", USA: "États-Unis" };
function guessCountry(): string {
  let tz = "";
  let loc = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { tz = ""; }
  try { loc = (typeof navigator !== "undefined" && navigator.language) || ""; } catch (e) { loc = ""; }
  const CA = ["Toronto", "Vancouver", "Edmonton", "Winnipeg", "Halifax", "St_Johns", "Regina", "Montreal", "Moncton", "Glace_Bay", "Goose_Bay", "Whitehorse", "Yellowknife", "Iqaluit", "Dawson", "Dawson_Creek", "Fort_Nelson", "Rankin_Inlet", "Resolute", "Cambridge_Bay", "Inuvik", "Swift_Current", "Thunder_Bay", "Nipigon", "Rainy_River", "Pangnirtung", "Atikokan", "Blanc-Sablon", "Creston"];
  if (tz.indexOf("America/") === 0) {
    const city = tz.slice(8);
    if (CA.indexOf(city) >= 0) return "Canada";
    const US = ["New_York", "Chicago", "Denver", "Los_Angeles", "Phoenix", "Anchorage", "Detroit", "Boise", "Juneau", "Sitka", "Nome", "Yakutat", "Metlakatla", "Adak", "Menominee"];
    if (US.indexOf(city) >= 0 || city.indexOf("Indiana/") === 0 || city.indexOf("Kentucky/") === 0 || city.indexOf("North_Dakota/") === 0) return "USA";
    return "Other Country";
  }
  if (tz === "Pacific/Honolulu" || tz === "US/Hawaii") return "USA";
  if (tz.indexOf("US/") === 0) return "USA";
  if (tz.indexOf("Canada/") === 0) return "Canada";
  if (tz === "Europe/London" || tz === "Europe/Belfast" || tz === "Europe/Jersey" || tz === "Europe/Guernsey" || tz === "Europe/Isle_of_Man" || tz === "GB") return "UK";
  if (tz.indexOf("Australia/") === 0) return "Australia";
  if (tz === "Pacific/Auckland" || tz === "Pacific/Chatham" || tz === "NZ") return "New Zealand";
  if (tz.length > 0 && tz.indexOf("/") > 0) return "Other Country";
  const l = loc.toLowerCase();
  if (l === "en-us") return "USA";
  if (l === "en-gb") return "UK";
  if (l === "en-au") return "Australia";
  if (l === "en-nz") return "New Zealand";
  return "Canada";
}
function geoOk(g: number, c: string): boolean {
  if (g < 0) return true;
  const e = GEO[g];
  return e[1] !== "Restricted" || e[0].indexOf(c) >= 0;
}
function geoLabel(g: number, fr: boolean): string {
  if (g < 0) return "";
  const e = GEO[g];
  if (e[1] === "Restricted") return e[0].map((x: string) => (fr ? OTHER_FR[x] || x : x)).join(" / ") + (fr ? " seulement" : " only");
  if (e[1] === "Conditional") return fr ? "Étudiants internationaux : approbation requise" : "International applicants: approval needed";
  return "";
}
function keepCurrent(opts: Opt[], value: string): Opt[] {
  if (value !== "All" && !opts.some((o) => o.value === value)) {
    return opts.concat([{ value, label: value }]);
  }
  return opts;
}

type SortCol = "exam" | "course";

function natCmp(a: string, b: string): number {
  const pa = a.split(/(\d+)/);
  const pb = b.split(/(\d+)/);
  const n = Math.max(pa.length, pb.length);
  for (let i = 0; i < n; i++) {
    const xa = pa[i] || "";
    const xb = pb[i] || "";
    const da = /^\d+$/.test(xa);
    const db = /^\d+$/.test(xb);
    if (da && db) {
      const d = Number(xa) - Number(xb);
      if (d !== 0) return d < 0 ? -1 : 1;
    } else {
      const al = xa.toLowerCase();
      const bl = xb.toLowerCase();
      if (al < bl) return -1;
      if (al > bl) return 1;
    }
  }
  return 0;
}

function sortGlyph(active: boolean, dir: "asc" | "desc"): string {
  if (!active) return "↕";
  return dir === "asc" ? "▲" : "▼";
}



function frCode(c: string): string {
  return FRC[c] ? FRC[c][0] : c;
}
function frTitle(c: string): string {
  return FRC[c] ? FRC[c][1] : CT[c];
}
function special(c: string): boolean {
  return c.startsWith("Capstone – ") || c.endsWith(" – Other Topics") || c.endsWith(" – Introduction") || c === "Preliminary – General";
}
function grpRank(c: string): number {
  const g = CG[c] || "";
  if (g === "Preliminary") return 0;
  if (g === "Basic Studies") return 1;
  if (g === "Complementary Studies") return 2;
  return 3;
}
function examCmp(a: string, b: string): number {
  const ra = grpRank(a);
  const rb = grpRank(b);
  if (ra !== rb) return ra - rb;
  const ga = CG[a] || "";
  const gb = CG[b] || "";
  if (ga !== gb) return ga < gb ? -1 : 1;
  const sa = a.startsWith("Capstone – ") ? 2 : a.endsWith(" – Other Topics") || a === "Preliminary – General" ? 1 : a.endsWith(" – Introduction") ? -1 : 0;
  const sb = b.startsWith("Capstone – ") ? 2 : b.endsWith(" – Other Topics") || b === "Preliminary – General" ? 1 : b.endsWith(" – Introduction") ? -1 : 0;
  if (sa !== sb) return sa - sb;
  const re = /^(\d\d)-[A-Za-z]+-([A-Z]?)(\d+)(.*)$/;
  const ma = re.exec(a);
  const mb = re.exec(b);
  if (ma && mb) {
    if (ma[2] !== mb[2]) return ma[2] < mb[2] ? -1 : 1;
    const d = Number(ma[3]) - Number(mb[3]);
    if (d !== 0) return d;
    const r = natCmp(ma[4], mb[4]);
    if (r !== 0) return r;
    return Number(ma[1]) - Number(mb[1]);
  }
  return natCmp(a, b);
}
function compFr(s: string, fr: boolean): string {
  return fr ? s.replace("Also take", "Suivre aussi").replace("for full coverage", "pour une couverture complète").replace("for more of this exam", "pour couvrir davantage cet examen") : s;
}
function covFr(s: string, fr: boolean): string {
  return fr ? s.replace("Covers:", "Couvre :").replace("Missing:", "Manque :") : s;
}

export default function App() {
  const theme = useGrokTheme();
  const [accSel, setAccSel] = useState<string[]>([]);
  const [cat, setCat] = useState("All");
  const [code, setCode] = useState("All");
  const [school, setSchool] = useState("All");
  const [lvlSel, setLvlSel] = useState<string[]>([]);
  const [langSel, setLangSel] = useState<string[]>([]);
  const [myCountry, setMyCountry] = useState<string>(guessCountry());
  const [showClosed, setShowClosed] = useState<boolean>(false);
  const [fullOnly, setFullOnly] = useState(false);
  const [activeOnly, setActiveOnly] = useState(false);
  const [openOnly, setOpenOnly] = useState(false);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [narrow, setNarrow] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [sbw, setSbw] = useState(0);
  const [hover, setHover] = useState<string>("");
  const [sel, setSel] = useState<Course | null>(null);
  const [exam, setExam] = useState<{ c: string; fr: boolean } | null>(null);
  const [sortKey, setSortKey] = useState<SortCol | "none">("exam");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const actions = useRef<Record<string, () => void>>({});
  const lastFire = useRef<{ k: string; t: number }>({ k: "", t: 0 });
  const armed = useRef<{ k: string; t: number }>({ k: "", t: 0 });

  const rows = useMemo(
    () =>
      D.map((r, i): Course => {
        const codeList = r[2] ? r[2].split("; ").filter((c: string) => c.length > 0) : [];
        return {
          id: i,
          school: SCH[r[0]],
          acc: ACC[r[0]],
          country: CO[r[0]],
          cat: r[1],
          cats: r[2].split("; ").map((c: string) => CG[c] || "").filter((c: string, k: number, a: string[]) => c.length > 0 && a.indexOf(c) === k),
          codeList,
          groups: r[18],
          code: r[3],
          title: r[4],
          desc: r[5],
          credits: r[9],
          len: r[20],
          tb: r[17],
          url: P[r[6]] + r[7],
          durl: r[21] >= 0 ? DU[r[21]] : P[r[6]] + r[7],
          status: r[8] === 1 ? "Inactive" : "Active",
          perm: r[13] === 1,
          enrol: EN[r[14]],
          geo: r[22],
          aurl: r[15] >= 0 ? AU[r[15]] : "",
          ipYes: r[11] === 1,
          ipText: r[12] >= 0 ? IP[r[12]] : "",
          caveat: r[16] >= 0 ? String(r[16]) : "",
          level: r[10] === 1 ? "Graduate" : r[10] === 2 ? "Undergraduate / Graduate" : "Undergraduate",
          fr: r[19] === 1,
          hay: (r[2] + " " + r[3] + " " + r[4] + " " + SCH[r[0]] + " " + r[5] + " " + codeList.concat(r[18].reduce((acc2: string[], g: Grp) => acc2.concat(g[2]), [] as string[])).map((c: string) => c + " " + (CT[c] || "") + " " + (EX[c] || "")).join(" ")).toLowerCase(),
        };
      }),
    []
  );

  const needle = q.trim().toLowerCase();

  const matchesCode = (r: Course, c: string): boolean => r.codeList.indexOf(c) >= 0 || r.groups.some((g) => g[0] === c || g[2].indexOf(c) >= 0);
  const showGroups = (r: Course): Grp[] => {
    if (code !== "All") {
      const own = r.groups.filter((g) => g[0] === code);
      if (own.length > 0) return [[own[0][0], own[0][1], [], own[0][3], own[0][4]]];
      const via = r.groups.filter((g) => g[2].indexOf(code) >= 0);
      return via.length > 0 ? [[code, via[0][1], [], via[0][3], via[0][4]]] : r.groups;
    }
    if (cat === "All") return r.groups;
    const sel: Grp[] = [];
    r.groups.forEach((g) => {
      if (CG[g[0]] === cat) {
        sel.push(g);
      } else {
        const a = g[2].filter((x) => CG[x] === cat).sort().reverse();
        if (a.length > 0) sel.push([a[0], g[1], a.slice(1), g[3], g[4]]);
      }
    });
    return sel.length > 0 ? sel : r.groups;
  };
  const isFull = (r: Course) => showGroups(r).some((g) => g[1] === "F");
  const terms = needle.split(/\s+/).filter((t: string) => t.length > 0);
  const pool = (ignore: string[]) =>
    rows.filter(
      (r) =>
        (accSel.length === 0 || accSel.indexOf(r.acc) >= 0) &&
        (ignore.indexOf("cat") >= 0 || cat === "All" || r.cats.indexOf(cat) >= 0) &&
        (ignore.indexOf("code") >= 0 || code === "All" || matchesCode(r, code)) &&
        (ignore.indexOf("school") >= 0 || school === "All" || r.school === school) &&
        (lvlSel.length === 0 || lvlSel.indexOf(r.level) >= 0 || (r.level === "Undergraduate / Graduate" && (lvlSel.indexOf("Undergraduate") >= 0 || lvlSel.indexOf("Graduate") >= 0))) &&
        (langSel.length === 0 || langSel.indexOf(r.fr ? "Français" : "English") >= 0) &&
        (showClosed || geoOk(r.geo, myCountry)) &&
        (!fullOnly || isFull(r)) &&
        (!activeOnly || r.status === "Active") &&
        (!openOnly || !r.perm) &&
        (!onlineOnly || !r.ipYes) &&
        terms.every((t: string) => r.hay.indexOf(t) >= 0)
    );
  const deps = [rows, accSel, cat, code, school, lvlSel, langSel, myCountry, showClosed, fullOnly, activeOnly, openOnly, onlineOnly, needle];
  const UI = langSel.length === 1 && langSel[0] === "Français";
  const L = (en: string, f: string) => (UI ? f : en);
  const countOpts = (key: string, get: (r: Course) => string[], names: string[]) => {
    const count: Record<string, number> = {};
    pool([key]).forEach((r) => get(r).forEach((c) => { count[c] = (count[c] || 0) + 1; }));
    return names.filter((n) => count[n]).map((n) => ({ value: n, label: n + " (" + count[n] + ")" }));
  };
  const schoolOptions = useMemo(() => keepCurrent([{ value: "All", label: L("All schools", "Tous les établissements") } as Opt].concat(countOpts("school", (r) => [r.school], SCH.slice().sort())), school), deps);
  const catOptions = useMemo(() => {
    const count: Record<string, number> = {};
    pool(["cat", "code"]).forEach((r) => r.cats.forEach((c) => { count[c] = (count[c] || 0) + 1; }));
    const disc = Object.keys(count).filter((c) => FIRST.indexOf(c) < 0).sort();
    const names = FIRST.filter((c) => count[c]).concat(disc);
    return keepCurrent([{ value: "All", label: L("All disciplines", "Toutes les disciplines") } as Opt].concat(names.map((c) => ({ value: c, label: c + " (" + count[c] + ")" }))), cat);
  }, deps);
  const codeOptions = useMemo(() => {
    const count: Record<string, number> = {};
    pool(["code"]).forEach((r) => r.codeList.forEach((c) => { count[c] = (count[c] || 0) + 1; }));
    const names = Object.keys(CT).filter((c) => count[c] && (cat === "All" || CG[c] === cat)).sort(examCmp);
    return keepCurrent([{ value: "All", label: L("All exam codes", "Tous les codes d’examen") } as Opt].concat(names.map((c) => ({ value: c, label: c + (CT[c] ? " · " + CT[c] : "") + " (" + count[c] + ")" }))), code);
  }, deps);

  useEffect(() => {
    const ok = (key: string, v: string, get: (r: Course) => string[]) => v === "All" || pool([key]).some((r) => (key === "code" ? matchesCode(r, v) : get(r).indexOf(v) >= 0));
    if (!ok("school", school, (r) => [r.school])) setSchool("All");
    if (!ok("cat", cat, (r) => r.cats)) setCat("All");
    if (!ok("code", code, (r) => r.codeList) || (code !== "All" && cat !== "All" && CG[code] !== cat)) setCode("All");
  }, deps);

  useEffect(() => {
    if (!sel && !exam) return;
    const onKey = (e: { key: string }) => {
      if (e.key === "Escape") {
        setSel(null);
        setExam(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel, exam]);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 760);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const filtered = useMemo(() => pool([]), deps);
  const courseCmp = (a: Course, b: Course) => natCmp(a.school, b.school) || natCmp(a.code, b.code);
  const examOf = (r: Course): string => {
    const gs = showGroups(r);
    return gs.length > 0 ? gs[0][0] : "";
  };
  const hits = useMemo(() => filtered.slice().sort((a: Course, b: Course) => {
    if (sortKey === "course") {
      const c = courseCmp(a, b);
      return sortDir === "asc" ? c : -c;
    }
    const e = examCmp(examOf(a), examOf(b));
    const c = e !== 0 ? e : courseCmp(a, b);
    return sortKey === "exam" && sortDir === "desc" ? -c : c;
  }), deps.concat([sortKey, sortDir]));
  const PS = 8;
  const pages = Math.max(1, Math.ceil(hits.length / PS));
  const pg = Math.min(page, pages);
  const shown = hits.slice((pg - 1) * PS, pg * PS);
  const goPage = (p: number) => {
    setPage(Math.max(1, Math.min(pages, p)));
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };
  const pageList = (cur: number, n: number): number[] => {
    const out: number[] = [];
    for (let p = 1; p <= n; p++) {
      if (p === 1 || p === n || Math.abs(p - cur) <= 1) out.push(p);
      else if (out[out.length - 1] !== 0) out.push(0);
    }
    return out;
  };

  useEffect(() => {
    setPage(1);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, deps.concat([sortKey, sortDir]));
  useEffect(() => {
    const sc = scrollRef.current;
    const measure = () => { if (sc) setSbw(sc.offsetWidth - sc.clientWidth); };
    measure();
    let ro: ResizeObserver | null = null;
    if (sc && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(sc);
    }
    window.addEventListener("resize", measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [hits.length, pg]);

  const onSort = (col: SortCol) => {
    if (sortKey !== col) {
      setSortKey(col);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortKey("exam");
      setSortDir("asc");
    }
  };
  const toggleIn = (arr: string[], v: string, set: (x: string[]) => void) => set(arr.indexOf(v) >= 0 ? arr.filter((x: string) => x !== v) : arr.concat([v]));

  const reset = () => {
    setAccSel([]); setCat("All"); setCode("All"); setSchool("All"); setLvlSel([]); setLangSel([]); setShowClosed(false);
    setFullOnly(false); setActiveOnly(false); setOpenOnly(false); setOnlineOnly(false); setQ(""); setSel(null); setExam(null);
    setSortKey("exam"); setSortDir("asc");
    setPage(1);
  };

  // One press path for every filter button (checkboxes, Reset, search clear). The same press can arrive as pointerdown, mousedown, pointerup and click, through React props AND through capture listeners on window (below), so a press counts as soon as ANY of them arrives, and the rest of that same press are ignored.
  const press = (k: string, src: string) => {
    const fn = actions.current[k];
    if (!fn) return;
    const now = Date.now();
    if (src !== "down" && armed.current.k === k && now - armed.current.t < 15000) {
      if (src === "click") armed.current = { k: k, t: now - 14400 };
      return;
    }
    // Checking Français reflows the sidebar before pointerup. Ignore the tail of
    // that press if it lands on a different control.
    if (src !== "down" && armed.current.k !== "" && armed.current.k !== k && now - armed.current.t < 15000) return;
    if (lastFire.current.k === k && now - lastFire.current.t < 450) return;
    lastFire.current = { k: k, t: now };
    if (src === "down") armed.current = { k: k, t: now };
    fn();
  };
  const pressRef = useRef(press);
  pressRef.current = press;
  useEffect(() => {
    const h = (ev: Event) => {
      if (ev.type === "keydown") {
        armed.current = { k: "", t: 0 };
        return;
      }
      const t = ev.target as Element | null;
      const el = t && typeof t.closest === "function" ? t.closest("[data-tap]") : null;
      if (!el) return;
      const k = el.getAttribute("data-tap") || "";
      const x = ev as unknown as { button?: number; pointerType?: string };
      if (typeof x.button === "number" && x.button !== 0) return;
      if (ev.type === "pointerdown") {
        if (x.pointerType !== "touch") pressRef.current(k, "down");
      } else if (ev.type === "mousedown") pressRef.current(k, "down");
      else if (ev.type === "pointerup") pressRef.current(k, "up");
      else pressRef.current(k, "click");
    };
    const types = ["pointerdown", "mousedown", "pointerup", "click", "keydown"];
    types.forEach((tp: string) => window.addEventListener(tp, h, true));
    return () => types.forEach((tp: string) => window.removeEventListener(tp, h, true));
  }, []);
  const tap = (k: string, fn: () => void) => {
    actions.current[k] = fn;
    return {
      "data-tap": k,
      onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
        const pt = (e.nativeEvent as unknown as { pointerType?: string }).pointerType;
        if (e.button === 0 && pt !== "touch") press(k, "down");
      },
      onMouseDown: (e: MouseEvent<HTMLButtonElement>) => {
        if (e.button === 0) press(k, "down");
      },
      onPointerUp: (e: PointerEvent<HTMLButtonElement>) => {
        if (e.button === 0) press(k, "up");
      },
      onClick: () => press(k, "click"),
      onKeyDown: () => {
        armed.current = { k: "", t: 0 };
      },
    };
  };

  const thStyle: CSSProperties = {
    ...theme.font.label,
    fontWeight: theme.weight.medium,
    color: theme.text.secondary,
    textAlign: "start",
    padding: "10px 12px",
    borderBottom: "1px solid " + theme.text.primary,
    borderRight: "1px solid " + theme.text.primary,
    background: theme.bg.base,
  };
  const tdStyle: CSSProperties = {
    ...theme.font.table,
    color: theme.text.primary,
    textAlign: "start",
    padding: "8px 12px",
    borderBottom: "1px solid " + theme.text.primary,
    borderRight: "1px solid " + theme.text.primary,
    verticalAlign: "top",
    overflowWrap: "break-word",
  };
  const badge: CSSProperties = {
    display: "inline-block",
    ...theme.font.label,
    color: theme.text.secondary,
    border: "1px solid " + theme.text.primary,
    borderRadius: 4,
    padding: "1px 6px",
    marginRight: 4,
    marginTop: 4,
  };
  const sectionLabel: CSSProperties = {
    ...theme.font.label,
    color: theme.text.tertiary,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    marginBottom: 8,
  };
  const thBtn: CSSProperties = {
    ...theme.font.label,
    fontWeight: theme.weight.medium,
    color: theme.text.secondary,
    background: "none",
    border: "none",
    padding: 0,
    margin: 0,
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    gap: 6,
    cursor: "pointer",
    textAlign: "start",
    fontFamily: theme.font.family,
  };
  const linkStyle: CSSProperties = { ...theme.font.body2, fontWeight: theme.weight.semibold, color: theme.text.primary };
  const overlay: CSSProperties = {
    position: "fixed",
    inset: 0,
    zIndex: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    background: "color-mix(in srgb, " + theme.text.primary + " 45%, transparent)",
  };
  const dialog: CSSProperties = {
    background: theme.bg.elevated,
    color: theme.text.primary,
    border: "1px solid " + theme.text.primary,
    borderRadius: theme.radius.lg,
    padding: 24,
    maxWidth: 720,
    width: "100%",
    maxHeight: "90vh",
    overflow: "auto",
    fontFamily: theme.font.family,
  };
  const closeBtn: CSSProperties = {
    background: "none",
    border: "none",
    padding: 4,
    margin: 0,
    cursor: "pointer",
    color: theme.text.primary,
    fontFamily: theme.font.family,
    fontSize: 24,
    lineHeight: 1,
  };

  const isFr = !!sel && sel.fr;
  const T = (en: string, f: string) => (isFr ? f : en);
  const cellBtn = (on: boolean): CSSProperties => ({
    background: on ? theme.fill.hover : "none",
    border: "none",
    borderRadius: 4,
    padding: "1px 4px",
    margin: "0 -4px",
    cursor: "pointer",
    color: "inherit",
    font: "inherit",
    textAlign: "start",
    textDecoration: on ? "underline" : "none",
    textUnderlineOffset: 2,
  });
  const openExam = (c: string, r: Course) => {
    setSel(null);
    setExam({ c, fr: r.fr && !!EXFR[c] });
  };
  const ex = exam ? EX[exam.c] : null;
  const exFr = !!exam && exam.fr;
  const E = (en: string, f: string) => (exFr ? f : en);
  const compNames = (g: Grp): string => {
    const m = /^Also take (.*) for full coverage\.$/.exec(g[4]);
    return m ? m[1] : "";
  };
  const tagOf = (g: Grp, fr: boolean, withComp?: boolean) => {
    if (g[1] === "") return "";
    if (g[1] === "F") return fr ? "complet" : "Full";
    const cn = withComp ? compNames(g) : "";
    if (cn) return fr ? "Partiel – Suivre " + cn + " pour une couverture complète" : "Partial – Take " + cn + " for full coverage";
    return fr ? "Partiel" : "Partial";
  };
  const LBL: Record<string, [string, string]> = {
    c: ["Course page", "Page du cours"],
    o: ["Online offering", "Offre en ligne"],
    e: ["How to enroll", "Comment s’inscrire"],
    co: ["Course & online offering", "Cours et offre en ligne"],
    oe: ["Online offering & enrollment", "Offre en ligne et inscription"],
    ce: ["Course & enrollment", "Cours et inscription"],
    coe: ["Course, online offering & enrollment", "Cours, offre en ligne et inscription"],
  };
  const linkGroups = (c: Course) => {
    const roles: string[][] = [["c", c.url], ["o", c.durl]];
    if (c.aurl) roles.push(["e", c.aurl]);
    const gs: { key: string; url: string }[] = [];
    roles.forEach((x) => {
      const hit = gs.filter((y) => y.url === x[1]);
      if (hit.length > 0) hit[0].key += x[0];
      else gs.push({ key: x[0], url: x[1] });
    });
    return gs;
  };
  const codeBtn = (c: string, r: Course, key: string) => (
    <button
      type="button"
      aria-label={"Exam details for " + c}
      onClick={() => openExam(c, r)}
      onMouseEnter={() => setHover(key)}
      onMouseLeave={() => setHover("")}
      style={cellBtn(hover === key)}
    >
      <span style={{ fontWeight: theme.weight.semibold }}>{c}</span>
      {CT[c] ? <span> {CT[c]}</span> : null}
    </button>
  );
  const hdrCell = (col: SortCol, label: string, last: boolean) => (
    <th
      scope="col"
      aria-sort={sortKey === col ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
      style={{ ...thStyle, boxSizing: "border-box", background: theme.bg.base, borderBottom: "none", borderRight: last ? "none" : "1px solid " + theme.text.primary }}
    >
      <button type="button" style={thBtn} onClick={() => onSort(col)} aria-label={"Sort by " + label}>
        <span>{label}</span>
        <span aria-hidden="true">{sortGlyph(sortKey === col, sortDir)}</span>
      </button>
    </th>
  );
  const creditNote = (r: Course) => r.credits;

  const BAR = 52;
  const lab: CSSProperties = { ...theme.font.label, color: theme.text.secondary, fontWeight: theme.weight.medium, marginBottom: 2, marginTop: 5 };
  const selStyle: CSSProperties = { width: "100%", ...theme.font.body2, color: theme.text.primary, background: theme.bg.base, border: "1px solid " + theme.text.primary, borderRadius: 6, padding: "6px 8px", fontFamily: theme.font.family };
  const cbRow: CSSProperties = { display: "flex", alignItems: "center", gap: 8, ...theme.font.body2, color: theme.text.primary, cursor: "pointer", padding: "1px 0" };
  const cb = (key: string, label: string, on: boolean, toggle: () => void) => (
    <button key={key} type="button" role="checkbox" aria-checked={on} {...tap("cb" + key, toggle)} style={{ ...cbRow, width: "100%", background: "transparent", border: "none", margin: 0, textAlign: "left", fontFamily: theme.font.family }}>
      <span aria-hidden="true" style={{ flex: "0 0 auto", width: 14, height: 14, boxSizing: "border-box", border: "1px solid " + theme.text.primary, borderRadius: 3, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, lineHeight: "11px", fontWeight: 700, color: theme.text.primary }}>{on ? "✓" : ""}</span>
      <span>{label}</span>
    </button>
  );
  const dd = (label: string, value: string, opts: Opt[], set: (v: string) => void) => (
    <Fragment>
      <div style={lab}>{label}</div>
      <select aria-label={label} value={value} onChange={(e: ChangeEvent<HTMLSelectElement>) => set(e.target.value)} style={selStyle}>
        {opts.map((o: Opt) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </Fragment>
  );
  const ACCL: Record<string, string> = { CEAB: UI ? "BCAPG" : "CEAB", "ABET-EAC": "ABET-EAC", "Other Washington Accord": UI ? "Autre – Accord de Washington" : "Other Washington Accord" };
  const filters = (
    <div>
      <div style={{ ...lab, marginTop: 0 }}>{L("You live in", "Vous habitez")}</div>
      <select aria-label={L("You live in", "Vous habitez")} value={myCountry} onChange={(e: ChangeEvent<HTMLSelectElement>) => setMyCountry(e.target.value)} style={selStyle}>
        {COUNTRIES.map((c: string) => (
          <option key={c} value={c}>{UI ? COUNTRIES_FR[c] : c}</option>
        ))}
      </select>
      {cb("g", L("Show courses closed to " + myCountry, "Afficher les cours fermés à " + COUNTRIES_FR[myCountry]), showClosed, () => setShowClosed((v: boolean) => !v))}
      <div style={lab}>{L("Accreditation", "Agrément")}</div>
      {["CEAB", "ABET-EAC", "Other Washington Accord"].map((v: string) => cb("a" + v, ACCL[v], accSel.indexOf(v) >= 0, () => toggleIn(accSel, v, setAccSel)))}
      {dd(L("School", "Établissement"), school, schoolOptions, setSchool)}
      {dd(L("Discipline", "Discipline"), cat, catOptions, setCat)}
      {dd(L("Exam code", "Code d’examen"), code, codeOptions, setCode)}
      <div style={lab}>{L("Level", "Niveau")}</div>
      {cb("lu", L("Undergraduate", "Premier cycle"), lvlSel.indexOf("Undergraduate") >= 0, () => toggleIn(lvlSel, "Undergraduate", setLvlSel))}
      {cb("lg", L("Graduate", "Cycles supérieurs"), lvlSel.indexOf("Graduate") >= 0, () => toggleIn(lvlSel, "Graduate", setLvlSel))}
      <div style={lab}>{L("Show only", "Afficher seulement")}</div>
      {cb("f", L("Full coverage only", "Couverture complète seulement"), fullOnly, () => setFullOnly((v: boolean) => !v))}
      {cb("s", L("Active only", "Cours actifs seulement"), activeOnly, () => setActiveOnly((v: boolean) => !v))}
      {cb("o", L("Open enrollment only", "Inscription libre seulement"), openOnly, () => setOpenOnly((v: boolean) => !v))}
      {cb("n", L("100% online only", "100 % en ligne seulement"), onlineOnly, () => setOnlineOnly((v: boolean) => !v))}
      <div style={lab}>{L("Language", "Langue")}</div>
      {cb("le", "English", langSel.indexOf("English") >= 0, () => toggleIn(langSel, "English", setLangSel))}
      {cb("lf", "Français", langSel.indexOf("Français") >= 0, () => toggleIn(langSel, "Français", setLangSel))}
      <div style={{ marginTop: 6 }}>
        <button type="button" onClick={() => reset()} style={{ ...theme.font.body2, fontFamily: theme.font.family, color: theme.text.primary, background: theme.bg.base, border: "1px solid " + theme.text.primary, borderRadius: 6, padding: "6px 12px", cursor: "pointer", whiteSpace: "nowrap" }}>
          {L("Reset all filters", "Réinitialiser les filtres")}
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: theme.font.family, color: theme.text.primary, background: theme.bg.base, position: "fixed", inset: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ flex: "0 0 auto", height: BAR, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", background: theme.bg.base, borderBottom: "1px solid " + theme.text.primary }}>
        {narrow ? (
          <button type="button" onClick={() => setDrawer(!drawer)} aria-expanded={drawer} style={{ ...selStyle, width: "auto", cursor: "pointer" }}>
            {L("Filters", "Filtres")}
          </button>
        ) : null}
        <div style={{ position: "relative", flex: 1, minWidth: 0 }}>
          <input
            type="text"
            aria-label={L("Search", "Rechercher")}
            value={q}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)}
            placeholder={L("Search courses, schools, exam codes, descriptions and syllabi", "Rechercher cours, établissements, examens, descriptions et programmes")}
            style={{ ...selStyle, width: "100%", boxSizing: "border-box", padding: "8px 30px 8px 10px" }}
          />
          {q.length > 0 ? (
            <button type="button" aria-label={L("Clear search", "Effacer la recherche")} {...tap("clearq", () => setQ(""))} style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)", width: 22, height: 22, padding: 0, border: "none", borderRadius: 11, background: "transparent", color: theme.text.secondary, cursor: "pointer", fontSize: 16, lineHeight: "20px", fontFamily: theme.font.family }}>
              {"×"}
            </button>
          ) : null}
        </div>
        <span style={{ ...theme.font.label, color: theme.text.secondary, whiteSpace: "nowrap" }}>{hits.length + " " + L(hits.length === 1 ? "course" : "courses", "cours")}</span>
      </div>
      <div style={{ display: "flex", flex: "1 1 0", minHeight: 0, overflow: "hidden" }}>
        {!narrow ? (
          <div role="complementary" style={{ position: "relative", zIndex: 2, flex: "0 0 240px", width: 240, height: "100%", boxSizing: "border-box", overflowY: "auto", padding: "6px 14px", borderRight: "1px solid " + theme.text.primary }}>
            {filters}
          </div>
        ) : null}
        <div style={{ flex: "1 1 0", minWidth: 0, height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {narrow && drawer ? <div style={{ flex: "0 0 auto", maxHeight: "50vh", overflowY: "auto", padding: "8px 12px", borderBottom: "1px solid " + theme.text.primary }}>{filters}</div> : null}
          <div style={{ flex: "0 0 auto", boxSizing: "border-box", margin: 0, padding: 0, paddingRight: sbw, background: theme.bg.base, borderBottom: "1px solid " + theme.text.primary }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, tableLayout: "fixed", margin: 0, padding: 0, fontFamily: theme.font.family }}>
              <colgroup>
                <col style={{ width: "52%" }} />
                <col style={{ width: "48%" }} />
              </colgroup>
              <thead>
                <tr>
                  {hdrCell("exam", L("CEQB Technical Exam", "Examen technique du BCCAG"), false)}
                  {hdrCell("course", L("Matching Online Course", "Cours en ligne correspondant"), true)}
                </tr>
              </thead>
            </table>
          </div>
          <div ref={scrollRef} style={{ flex: "1 1 0", minHeight: 0, overflowY: "auto", position: "relative", margin: 0, padding: 0, scrollSnapType: "y mandatory" }}>
          <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, tableLayout: "fixed", margin: 0, padding: 0, fontFamily: theme.font.family }}>
            <colgroup>
              <col style={{ width: "52%" }} />
              <col style={{ width: "48%" }} />
            </colgroup>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id} style={{ scrollSnapAlign: "start", scrollSnapStop: "normal" }}>
                  <td style={tdStyle}>
                    {showGroups(r).map((g) => (
                      <div key={g[0]} style={{ marginBottom: 6 }}>
                        {special(g[0]) ? <span style={{ fontWeight: theme.weight.semibold }}>{g[0]}</span> : codeBtn(g[0], r, "e" + r.id + "|" + g[0])}
                        {tagOf(g, UI, true) ? <div style={{ ...theme.font.label, color: theme.text.secondary }}>{tagOf(g, UI, true)}</div> : null}
                        {g[2].length > 0 ? (
                          <div style={{ ...theme.font.label, color: theme.text.tertiary }}>
                            {"aka "}
                            {g[2].map((a, k) => (
                              <Fragment key={a}>
                                {k > 0 ? ", " : ""}
                                <button type="button" aria-label={"Exam details for " + a} onClick={() => openExam(a, r)} onMouseEnter={() => setHover("e" + r.id + "|" + a)} onMouseLeave={() => setHover("")} style={cellBtn(hover === "e" + r.id + "|" + a)}>
                                  {a}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </td>
                  <td
                    tabIndex={0}
                    role="button"
                    aria-label={"Course details for " + r.code}
                    onClick={() => setSel(r)}
                    onKeyDown={(e: KeyboardEvent<HTMLTableCellElement>) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSel(r);
                      }
                    }}
                    onMouseEnter={() => setHover("c" + r.id)}
                    onMouseLeave={() => setHover("")}
                    style={{ ...tdStyle, borderRight: "none", cursor: "pointer", background: hover === "c" + r.id ? theme.fill.hover : "transparent" }}
                  >
                    <div>
                      <span style={{ fontWeight: theme.weight.semibold, textDecoration: hover === "c" + r.id ? "underline" : "none", textUnderlineOffset: 2 }}>{r.code}</span>
                      <span> {r.title}</span>
                    </div>
                    <div style={{ fontSize: 11, lineHeight: 1.25, fontWeight: theme.weight.regular, color: theme.text.secondary, marginTop: 2 }}>
                      {r.school} · {r.level === "Graduate" ? L("Graduate", "Cycles supérieurs") : r.level === "Undergraduate / Graduate" ? L("Undergraduate / Graduate", "Premier cycle / Cycles supérieurs") : L("Undergraduate", "Premier cycle")}
                    </div>
                    {r.status === "Inactive" ? <span style={badge}>{L("Inactive", "Inactif")}</span> : null}
                    {geoLabel(r.geo, UI) ? <span style={badge}>{geoLabel(r.geo, UI)}</span> : null}
                    {r.perm ? <span style={badge}>{L("Permission required", "Autorisation requise")}</span> : null}
                    {r.ipYes ? <span style={badge}>{L("In person required", "Présence requise")}</span> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pages > 1 ? (
            <nav aria-label={L("Pages", "Pages")} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4, padding: "8px 12px", ...theme.font.body2, fontFamily: theme.font.family, color: theme.text.primary }}>
              <button type="button" disabled={pg <= 1} onClick={() => goPage(pg - 1)} style={{ ...theme.font.body2, fontFamily: theme.font.family, background: "none", border: "none", borderRadius: 4, padding: "2px 6px", margin: 0, color: pg <= 1 ? theme.text.tertiary : theme.text.primary, cursor: pg <= 1 ? "default" : "pointer" }}>{"‹ " + L("Prev", "Préc.")}</button>
              {pageList(pg, pages).map((p: number, k: number) => p === 0 ? (
                <span key={"gap" + k} aria-hidden="true" style={{ padding: "2px 4px", color: theme.text.secondary }}>{"…"}</span>
              ) : (
                <button key={p} type="button" aria-label={L("Page ", "Page ") + p} aria-current={p === pg ? "page" : undefined} onClick={() => goPage(p)} style={{ ...theme.font.body2, fontFamily: theme.font.family, background: p === pg ? theme.text.primary : "none", color: p === pg ? theme.bg.base : theme.text.primary, fontWeight: p === pg ? theme.weight.semibold : theme.weight.regular, border: "none", borderRadius: 4, padding: "2px 7px", margin: 0, cursor: "pointer", minWidth: 24 }}>{p}</button>
              ))}
              <button type="button" disabled={pg >= pages} onClick={() => goPage(pg + 1)} style={{ ...theme.font.body2, fontFamily: theme.font.family, background: "none", border: "none", borderRadius: 4, padding: "2px 6px", margin: 0, color: pg >= pages ? theme.text.tertiary : theme.text.primary, cursor: pg >= pages ? "default" : "pointer" }}>{L("Next", "Suiv.") + " ›"}</button>
            </nav>
          ) : null}
          </div>
        </div>
      </div>
      {exam && ex ? (
        <div role="presentation" onClick={() => setExam(null)} style={overlay}>
          <div role="dialog" aria-modal="true" aria-labelledby="exam-dialog-title" onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={dialog}>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
              <button type="button" aria-label={E("Close", "Fermer")} onClick={() => setExam(null)} style={closeBtn}>×</button>
            </div>
            <div id="exam-dialog-title" style={{ ...theme.font.heading2, fontWeight: theme.weight.semibold, marginBottom: 4 }}>
              {exFr ? frCode(exam.c) : exam.c}
            </div>
            <div style={{ ...theme.font.heading3, marginBottom: TXU[CG[exam.c]] ? 8 : 24 }}>{exFr ? frTitle(exam.c) : CT[exam.c]}</div>
            {TXU[CG[exam.c]] ? (
              <div style={{ marginBottom: 24 }}>
                <a href={TXU[CG[exam.c]]} target="_blank" rel="noreferrer" style={linkStyle}>{E("Syllabus PDF (techexam.ca)", "Programme d’examen en PDF (techexam.ca)")}</a>
              </div>
            ) : null}
            {/^\d\d-Mec-[AB]6$/.test(exam.c) ? (
              <div style={{ ...theme.font.body2, color: theme.text.secondary, marginBottom: 24 }}>
                {E("Note: PEO (Ontario) swaps these two exams. In PEO’s numbering Mec-A6 is Advanced Fluid Mechanics and Mec-B6 is Fluid Machinery, the reverse of Engineers Canada, APEGA and the other regulators.",
                  "Remarque : PEO (Ontario) inverse ces deux examens. Dans la numérotation de PEO, Mec-A6 est Mécanique des fluides avancée et Mec-B6 est Machines hydrauliques, l’inverse d’Ingénieurs Canada, de l’APEGA et des autres ordres.")}
              </div>
            ) : null}
            {(AK[exam.c] && AK[exam.c].length > 0) || AKN[exam.c] ? (
              <div style={{ ...theme.font.body2, color: theme.text.secondary, marginBottom: 24 }}>
                {E("Also known as ", "Aussi appelé ")}
                {(AK[exam.c] || []).map((a: string, k: number) => (
                  <Fragment key={a}>
                    {k > 0 ? ", " : ""}
                    <button type="button" aria-label={"Exam details for " + a} onClick={() => setExam({ c: a, fr: exam.fr && !!EXFR[a] })} style={cellBtn(false)}>
                      {a}
                    </button>
                  </Fragment>
                ))}
                {AKN[exam.c] ? ((AK[exam.c] || []).length > 0 ? ", " : "") + AKN[exam.c].join(", ") : ""}
              </div>
            ) : null}
            <div style={sectionLabel}>{E("Syllabus", "Programme d’examen")}</div>
            <div style={{ ...theme.font.body1, marginBottom: 24, color: theme.text.primary }}>{exFr ? EXFR[exam.c] : ex}</div>
            {TB[exam.c] && TB[exam.c].length > 0 ? (
              <Fragment>
                <div style={sectionLabel}>{E("Reference textbooks", "Manuels de référence")}</div>
                <div>
                  {TB[exam.c].map((t: string, k: number) => (
                    <div key={k} style={{ ...theme.font.body2, marginBottom: 4 }}>{t}</div>
                  ))}
                </div>
              </Fragment>
            ) : null}
          </div>
        </div>
      ) : null}
      {sel ? (
        <div role="presentation" onClick={() => setSel(null)} style={overlay}>
          <div role="dialog" aria-modal="true" aria-labelledby="course-dialog-title" onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={dialog}>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
              <button type="button" aria-label={T("Close", "Fermer")} onClick={() => setSel(null)} style={closeBtn}>×</button>
            </div>
            <div id="course-dialog-title" style={{ ...theme.font.heading2, fontWeight: theme.weight.semibold, marginBottom: 4 }}>{sel.code}</div>
            <div style={{ ...theme.font.heading3, marginBottom: 8 }}>{sel.title}</div>
            <div style={{ ...theme.font.body2, color: theme.text.secondary, marginBottom: 4 }}>
              {sel.school} · {sel.country} · {isFr && sel.acc === "CEAB" ? "BCAPG" : sel.acc === "Other Washington Accord" ? (isFr ? "Autre – Accord de Washington" : "Other Washington Accord") + " (" + (WAB[sel.school] || "") + ")" : sel.acc}
            </div>
            <div style={{ ...theme.font.body2, color: theme.text.secondary, marginBottom: 24 }}>
              {isFr ? (sel.level === "Graduate" ? "Cycles supérieurs" : sel.level === "Undergraduate / Graduate" ? "Premier cycle / Cycles supérieurs" : "Premier cycle") : sel.level}
              {sel.credits ? " · " + T("Credits: ", "Crédits : ") + creditNote(sel) : ""}
              {sel.len ? " · " + T("Course length: ", "Durée : ") + sel.len : ""}
              {" · " + T("Status: ", "Statut : ") + (isFr ? (sel.status === "Inactive" ? "Inactif (aucune section en ligne actuelle ou à venir trouvée)" : "Actif") : sel.status === "Inactive" ? "Inactive (no current or upcoming online section found)" : "Active")}
            </div>
            <div style={sectionLabel}>{T("Exam coverage", "Couverture des examens")}</div>
            <div style={{ marginBottom: 24 }}>
              {sel.groups.map((g) => (
                <div key={g[0]} style={{ ...theme.font.body2, marginBottom: 8 }}>
                  {special(g[0]) ? <span style={{ fontWeight: theme.weight.semibold }}>{isFr ? frCode(g[0]) : g[0]}</span> : codeBtn(g[0], sel, "p|" + g[0])}
                  {tagOf(g, isFr) ? <span style={{ color: theme.text.secondary }}>{" · " + tagOf(g, isFr)}</span> : null}
                  {g[3] ? <div style={{ color: theme.text.secondary }}>{covFr(g[3], isFr)}</div> : null}
                  {g[4] ? <div style={{ fontWeight: theme.weight.semibold }}>{compFr(g[4], isFr)}</div> : null}
                  {AKN[g[0]] ? <div style={{ ...theme.font.label, color: theme.text.tertiary }}>{T("Also known as ", "Aussi appelé ") + AKN[g[0]].join(", ")}</div> : null}
                  {g[2].length > 0 ? (
                    <div style={{ ...theme.font.label, color: theme.text.tertiary }}>
                      {T("aka ", "aussi ")}
                      {g[2].map((a, k) => (
                        <Fragment key={a}>
                          {k > 0 ? ", " : ""}
                          <button type="button" aria-label={"Exam details for " + a} onClick={() => openExam(a, sel)} style={cellBtn(false)}>{a}</button>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
            <div style={sectionLabel}>{T("Official description", "Description officielle")}</div>
            <div style={{ ...theme.font.body1, marginBottom: 8, color: theme.text.primary }}>
              {sel.desc || <span style={{ color: theme.text.tertiary }}>{T("Official description not found.", "Description officielle introuvable.")}</span>}
            </div>
            <div style={{ marginBottom: 24, display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
              {linkGroups(sel).map((lg) => (
                <a key={lg.key} href={lg.url} target="_blank" rel="noreferrer" style={linkStyle}>{isFr ? LBL[lg.key][1] : LBL[lg.key][0]}</a>
              ))}
            </div>
            <div style={sectionLabel}>{T("How to enrol as a non-degree student", "S’inscrire sans être inscrit à un programme")}</div>
            <div style={{ ...theme.font.body2, marginBottom: 4 }}>
              <span style={{ fontWeight: theme.weight.semibold }}>{sel.perm ? T("Permission required. ", "Autorisation requise. ") : T("Open. ", "Libre. ")}</span>
              {sel.enrol}
            </div>
            {geoLabel(sel.geo, isFr) ? (
              <div style={{ ...theme.font.body2, marginBottom: 4 }}>
                <span style={{ fontWeight: theme.weight.semibold }}>{geoLabel(sel.geo, isFr)}. </span>
                {GEO[sel.geo][2]}
                {GEO[sel.geo][3] ? <span> <a href={GEO[sel.geo][3]} target="_blank" rel="noreferrer" style={linkStyle}>{T("Source", "Source")}</a></span> : null}
              </div>
            ) : null}
            <div style={{ marginBottom: 24 }} />
            {sel.ipText ? (
              <Fragment>
                <div style={sectionLabel}>{sel.ipYes ? T("In person required", "Présence requise") : T("Exams and in-person details", "Examens et présence")}</div>
                <div style={{ ...theme.font.body2, marginBottom: 24 }}>{sel.ipText}</div>
              </Fragment>
            ) : null}
            {sel.tb ? (
              <Fragment>
                <div style={sectionLabel}>{T("Textbook", "Manuel")}</div>
                <div style={{ ...theme.font.body2, marginBottom: 24 }}>{sel.tb}</div>
              </Fragment>
            ) : null}
            {sel.caveat ? (
              <div style={{ ...theme.font.body2, color: theme.text.secondary }}>
                {isFr ? CVF[Number(sel.caveat)] : CV[Number(sel.caveat)]}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
