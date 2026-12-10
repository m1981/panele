/* ============================================================
 * SSOT – jedyne źródło liczb i ustawień.
 * Pojęcia (nazwy i znaczenia: krawędź P/W, kawałek a/b, START/META, …) definiuje SLOWNIK.md.
 * ============================================================ */
const CONFIG = Object.freeze({
  room: Object.freeze({ name: "Salon", lengthMm: 6577, widthMm: 5727,
    walls: Object.freeze({ terrace: "TARAS", kitchen: "KUCHNIA", row1: "ściana rzędu 1", opposite: "ściana przeciwległa" }),
    planSides: Object.freeze({ top: "terrace", bottom: "kitchen", right: "row1", left: "opposite" }),   // która ściana leży na której stronie planu
    roleNames: Object.freeze({ start: "START", meta: "META" }),
    // Wnęki okienne w ścianie TARAS (szkic użytkownika 10.12.2026): odcinki od ściany rzędu 1: 49 | wnęka 116 | 238 | wnęka 116 | ≈54 cm (reszta do 572,7)
    recesses: Object.freeze([
      Object.freeze({ name: "wnęka okienna 1", wall: "terrace", fromRow1WallMm: 490, widthMm: 1160, depthMm: 160 }),
      Object.freeze({ name: "wnęka okienna 2", wall: "terrace", fromRow1WallMm: 4030, widthMm: 1160, depthMm: 160 })
    ]) }),
  expansionGapMm: 12,
  panel: Object.freeze({ name: "Kronoplus Dąb Paryski 7 mm AC4", lengthMm: 1285, widthMm: 192, perPack: 10,
    tongueMm: 15 }),   // pióro zmierzone przez użytkownika
  cutting: Object.freeze({ kerfMm: 3, minPieceMm: 300, minJointOffsetMm: 300, minRowWidthMm: 50,
    minNotchMm: 20 }),   // węższe zachodzenie rzędu na wnękę pomijamy – mieści się w szczelinie dylatacyjnej
  purchase: Object.freeze({ reserveRatio: 0.05 }),
  patterns: Object.freeze({
    p30_70_110: Object.freeze({ label: "30 / 70 / 110 cm (zalecany)", baseMm: 300, stepMm: 400, cycle: 3 }),
    third:      Object.freeze({ label: "1/3 długości panela", baseMm: 300, stepFraction: 1 / 3, cycle: 3 }),
    quarter:    Object.freeze({ label: "1/4 długości panela", baseMm: 300, stepFraction: 1 / 4, cycle: 4 })
  }),
  decor: Object.freeze({ variantsMin: 1, variantsMax: 10, labelPrefix: "W" }),
  picking: Object.freeze({ mixPacksMin: 2, mixPacksMax: 5 }),
  defaults: Object.freeze({ pattern: "p30_70_110", startEdge: "top", picking: "sequential", mixPacks: 3, variants: 10, colorBy: "variant" }),
  print: Object.freeze({ layoutPages: 2 }),
  ids: Object.freeze({ pieceSuffix: Object.freeze({ W: "a", P: "b" }), packPrefix: "P", numberDigits: 2 }),   // kawałek a = z krótką krawędzią W, b = z krótką krawędzią P
  draw: Object.freeze({
    marginMm: 520, wallStrokeMm: 40, labelFontMm: 120, rowNoFontMm: 70, idFontMm: 58, variantFontMm: 56,
    minLenForIdMm: 450, minLenForVariantMm: 120, variantInsetMm: 95,
    edgeStrokeMm: 10, grooveDash: "30 22", cutStrokeMm: 14, cutDash: "40 25",
    edgeInsetMm: 22, triangleHalfMm: 32, triangleDepthMm: 38, highlightStrokeMm: 34, conflictStrokeMm: 12,
    packColors: Object.freeze(["#e6cda6", "#d4b285", "#ecd9ba", "#c9a678"]),
    variantColors: Object.freeze(["#f4c7a1", "#c9e4b4", "#b9d7f0", "#f3e19a", "#e0c3ec", "#a9e0d8", "#f6b7b7", "#d9d2b6", "#c7c9f2", "#f8d3e6"]),
    offcutTint: "#ffffff66",
    edgeColor: "#5b3a1e", cutColor: "#c62828", highlightColor: "#1e6fd9", conflictColor: "#d50000",
    wallColor: "#1f2430", textColor: "#3a2a18", labelColor: "#6b7280"
  })
});

/* ============================================================
 * Edge – krótka krawędź panela: "W" (wpust, półka) albo "P" (pióro)
 * ============================================================ */
const Edge = Object.freeze({ W: "W", P: "P", other: (e) => (e === "W" ? "P" : "W") });

/* ============================================================
 * Walls – nazwy ścian i role START/META (role wyliczane ze strony startu)
 * ============================================================ */
const Walls = Object.freeze({
  OPPOSITE_SIDE: Object.freeze({ top: "bottom", bottom: "top", left: "right", right: "left" }),
  nameOf: (cfg, side) => cfg.room.walls[cfg.room.planSides[side]],
  /** startSide – strona planu ("top" | "bottom"), przy której zaczyna się każdy rząd */
  roles(cfg, startSide) {
    const metaSide = Walls.OPPOSITE_SIDE[startSide], N = cfg.room.roleNames;
    const role = (side, roleName) => {
      const name = Walls.nameOf(cfg, side);
      return Object.freeze({ side, name, role: roleName, label: `${name} (${roleName})` });
    };
    return Object.freeze({ start: role(startSide, N.start), meta: role(metaSide, N.meta) });
  }
});

/* ============================================================
 * Format – prezentacja liczb
 * ============================================================ */
const Format = Object.freeze({
  mm: (mm) => `${mm}\u00a0mm`,   // twarda spacja: liczba nie odrywa się od jednostki
  cm: (mm) => (mm / 10).toFixed(1).replace(".", ",") + " cm",
  m: (mm) => (mm / 1000).toFixed(3).replace(".", ",") + " m",
  pct: (ratio) => (ratio * 100).toFixed(1).replace(".", ",") + "%",
  variant: (v, cfg) => `${cfg.decor.labelPrefix}${v}`
});

/* ============================================================
 * IOffsetStrategy { label, startLengthForRow(i), rowType(i) }
 * ============================================================ */
const OffsetStrategyFactory = Object.freeze({
  create(patternKey, cfg) {
    const p = cfg.patterns[patternKey];
    const stepMm = p.stepMm ?? cfg.panel.lengthMm * p.stepFraction;
    const starts = Array.from({ length: p.cycle }, (_, k) => Math.round(p.baseMm + k * stepMm));
    const FIRST_TYPE_CHAR = "A".charCodeAt(0);
    return Object.freeze({
      label: p.label,
      startLengthForRow: (i) => starts[i % p.cycle],
      rowType: (i) => String.fromCharCode(FIRST_TYPE_CHAR + (i % p.cycle))
    });
  }
});

/* ============================================================
 * IVariantModel { variantOf(numberInPack) } – numeracja od nowa w każdej paczce
 * ============================================================ */
const VariantModelFactory = Object.freeze({
  create(variantCount) {
    return Object.freeze({ count: variantCount, variantOf: (numInPack) => ((numInPack - 1) % variantCount) + 1 });
  }
});

/* ============================================================
 * RecessModel – wnęki w ścianie START: o ile rząd jest dłuższy i czy kawałek
 * początkowy potrzebuje wycięcia narożnego (gdy rząd tylko częściowo trafia we wnękę)
 * ============================================================ */
const RecessModel = Object.freeze({
  /** rowFromMm / rowToMm – położenie rzędu mierzone od ściany rzędu 1 */
  forRow(cfg, startWallKey, rowFromMm, rowToMm) {
    const gap = cfg.expansionGapMm, min = cfg.cutting.minNotchMm;
    for (const rc of cfg.room.recesses) {
      if (rc.wall !== startWallKey) continue;
      const inFrom = rc.fromRow1WallMm + gap, inTo = rc.fromRow1WallMm + rc.widthMm - gap;
      const overlap = Math.min(rowToMm, inTo) - Math.max(rowFromMm, inFrom);
      if (overlap < min) continue;
      const rowWidth = rowToMm - rowFromMm, cutAway = rowWidth - overlap;
      const notch = cutAway <= 0 ? null   // każde zachodzenie na węgar wnęki wymaga wycięcia, nawet wąskiego
        : Object.freeze({ widthMm: Math.round(cutAway), depthMm: rc.depthMm, side: rowFromMm < inFrom ? "row1" : "far" });
      return Object.freeze({ name: rc.name, depthMm: rc.depthMm, notch });
    }
    return null;
  }
});

/* ============================================================
 * RowPlanner – geometria rzędów
 * ============================================================ */
const RowPlanner = Object.freeze({
  plan(cfg, strategy) {
    const gap = cfg.expansionGapMm;
    const layLengthMm = cfg.room.lengthMm - 2 * gap;
    const layWidthMm = cfg.room.widthMm - 2 * gap;
    const P = cfg.panel.lengthMm, PW = cfg.panel.widthMm;
    const rowCount = Math.ceil(layWidthMm / PW);
    const startWallKey = cfg.room.planSides[cfg.defaults.startEdge];
    const rows = [];
    for (let r = 0; r < rowCount; r++) {
      const widthMm = Math.min(PW, layWidthMm - r * PW);
      const startMm = strategy.startLengthForRow(r);
      const fullCount = Math.floor((layLengthMm - startMm) / P);
      const endMm = layLengthMm - startMm - fullCount * P;
      const rowFromMm = gap + r * PW;
      const recess = RecessModel.forRow(cfg, startWallKey, rowFromMm, rowFromMm + widthMm);
      const extMm = recess ? recess.depthMm : 0;   // wnęka wydłuża tylko kawałek początkowy – styki zostają na miejscu
      const segments = [{ role: "start", lenMm: startMm + extMm }];
      for (let k = 0; k < fullCount; k++) segments.push({ role: "full", lenMm: P });
      if (endMm > 0) segments.push({ role: "end", lenMm: endMm });
      let offset = -extMm;
      segments.forEach((s) => { s.offsetMm = offset; offset += s.lenMm; });
      const prevStart = r > 0 ? strategy.startLengthForRow(r - 1) : null;
      const jointOffsetMm = prevStart === null ? null : RowPlanner.jointDistance(startMm, prevStart, P);
      const warnings = [];
      if (startMm < cfg.cutting.minPieceMm) warnings.push(`kawałek początkowy ${Format.cm(startMm)} < ${Format.cm(cfg.cutting.minPieceMm)}`);
      if (endMm > 0 && endMm < cfg.cutting.minPieceMm) warnings.push(`kawałek końcowy ${Format.cm(endMm)} < ${Format.cm(cfg.cutting.minPieceMm)}`);
      if (jointOffsetMm !== null && jointOffsetMm < cfg.cutting.minJointOffsetMm) warnings.push(`przesunięcie styków ${Format.cm(jointOffsetMm)} < ${Format.cm(cfg.cutting.minJointOffsetMm)}`);
      if (widthMm < cfg.cutting.minRowWidthMm) warnings.push(`rząd tylko ${Format.cm(widthMm)} szerokości`);
      if (startMm + extMm + cfg.cutting.kerfMm > P) warnings.push(`kawałek początkowy z wnęką ${Format.cm(startMm + extMm)} dłuższy niż panel`);
      rows.push({ index: r, number: r + 1, type: strategy.rowType(r), widthMm,
        isFirst: r === 0, isLast: r === rowCount - 1, ripped: widthMm < PW,
        startMm, endMm, segments, jointOffsetMm, warnings, recess });
    }
    return Object.freeze({ layLengthMm, layWidthMm, rows });
  },
  jointDistance(a, b, period) {
    const d = (((a - b) % period) + period) % period;
    return Math.min(d, period - d);
  }
});

/* ============================================================
 * IPanelSource { next(), count(), packsOpened() }
 * ============================================================ */
class PanelSourceBase {
  constructor(cfg, variantModel) { this.cfg = cfg; this.variantModel = variantModel; this.taken = 0; this.maxPack = 0; }
  makePanel(pack, num) {
    this.taken++; this.maxPack = Math.max(this.maxPack, pack);
    const id = `${this.cfg.ids.packPrefix}${pack}-${String(num).padStart(this.cfg.ids.numberDigits, "0")}`;
    return { id, pack, num, variant: this.variantModel.variantOf(num) };
  }
  count() { return this.taken; }
  packsOpened() { return this.maxPack; }
}
/** Paczka po paczce: P1-01…P1-10, P2-01… */
class SequentialPackSource extends PanelSourceBase {
  next() {
    const i = this.taken, per = this.cfg.panel.perPack;
    return this.makePanel(Math.floor(i / per) + 1, (i % per) + 1);
  }
}
/** Mieszanie: otwierasz k paczek i bierzesz po jednej sztuce z każdej na zmianę */
class MixedPackSource extends PanelSourceBase {
  constructor(cfg, variantModel, mixPacks, totalPacks) {
    super(cfg, variantModel);
    this.order = MixedPackSource.buildOrder(cfg.panel.perPack, mixPacks, totalPacks, variantModel.count);
  }
  static buildOrder(perPack, k, totalPacks, variantCount) {
    const order = [];
    for (let first = 1; first <= totalPacks; first += k) {
      const last = Math.min(first + k - 1, totalPacks);
      const batch = last - first + 1;
      const shift = Math.max(1, Math.floor(variantCount / batch));   // każda paczka zaczyna od innego wariantu, żeby sąsiednie sztuki się różniły
      for (let round = 0; round < perPack; round++) for (let j = 0; j < batch; j++) {
        order.push({ pack: first + j, num: ((round + j * shift) % perPack) + 1 });
      }
    }
    return order;
  }
  next() {
    const i = this.taken;
    if (i < this.order.length) return this.makePanel(this.order[i].pack, this.order[i].num);
    const extra = i - this.order.length, per = this.cfg.panel.perPack;
    const lastPack = this.order.length ? this.order[this.order.length - 1].pack : 0;
    return this.makePanel(lastPack + Math.floor(extra / per) + 1, (extra % per) + 1);
  }
}

/* ============================================================
 * PieceAllocator – przydział sztuk i odłożonych reszt (zna tylko IPanelSource)
 * ============================================================ */
const PieceAllocator = Object.freeze({
  allocate(rowPlan, panelSource, cfg) {
    const { kerfMm, minPieceMm } = cfg.cutting;
    const P = cfg.panel.lengthMm;
    const suffix = cfg.ids.pieceSuffix;
    const gapText = Format.mm(cfg.expansionGapMm);
    const offcuts = [];   // odłożone reszty
    const pieces = [];
    const takeOffcut = (edge, lenMm) => {
      const c = offcuts.filter((o) => o.edge === edge && o.lenMm >= lenMm).sort((x, y) => x.lenMm - y.lenMm);
      if (!c.length) return null;
      offcuts.splice(offcuts.indexOf(c[0]), 1);
      return c[0];
    };
    const storeOrDiscard = (id, lenMm, edge, panel) => {
      if (lenMm >= minPieceMm) { offcuts.push({ id, lenMm, edge, pack: panel.pack, variant: panel.variant }); return `odłóż resztę ${id} (${Format.cm(lenMm)})`; }
      return `reszta ${Format.cm(Math.max(lenMm, 0))} – odpad`;
    };
    for (const row of rowPlan.rows) {
      for (const seg of row.segments) {
        const needEdge = seg.role === "start" ? Edge.W : Edge.P;   // kawałek początkowy = kawałek a, końcowy = kawałek b
        let id, source, pack, variant, text, cut = null;
        if (seg.role === "full") {
          const p = panelSource.next();
          ({ id, pack, variant } = p); source = "pack";
          text = `Weź ${p.id} z paczki ${p.pack} – cały panel.`;
        } else {
          const otherEdge = Edge.other(needEdge);
          const o = takeOffcut(needEdge, seg.lenMm);
          if (o) {
            ({ id, pack, variant } = o); source = "offcut";
            const rest = Math.max(o.lenMm - seg.lenMm - kerfMm, 0);
            cut = { kind: "offcut", sourceId: o.id, sourceLenMm: o.lenMm, keepEdge: needEdge, usedLenMm: seg.lenMm, restLenMm: rest, restStored: false };
            text = `Weź odłożoną resztę ${o.id} (${Format.cm(o.lenMm)}) i utnij ${Format.cm(seg.lenMm)} od strony krawędzi ${needEdge}; reszta ${Format.cm(rest)} – odpad.`;
          } else {
            const p = panelSource.next();
            pack = p.pack; variant = p.variant; source = "cut"; id = p.id + suffix[needEdge];
            const restLenMm = P - seg.lenMm - kerfMm;
            cut = { kind: "new", sourceId: p.id, sourceLenMm: P, keepEdge: needEdge, usedLenMm: seg.lenMm,
                    restId: p.id + suffix[otherEdge], restLenMm, restStored: restLenMm >= minPieceMm };
            const restNote = storeOrDiscard(p.id + suffix[otherEdge], restLenMm, otherEdge, p);
            text = `Weź ${p.id} z paczki ${p.pack}: utnij ${Format.cm(seg.lenMm)} od strony krawędzi ${needEdge} → kawałek ${id}; ${restNote}.`;
          }
          if (seg.role === "end") text += ` Długość sprawdź miarką na miejscu (ze szczeliną dylatacyjną ${gapText}).`;
        }
        const notch = seg.role === "start" && row.recess ? row.recess.notch : null;
        if (seg.role === "start" && row.recess) {
          text += ` ${row.recess.name}: kawałek dłuższy o ${Format.cm(row.recess.depthMm)}, zaczyna się przy dnie wnęki (szczelina ${gapText}).`;
          if (notch) text += ` Wytnij narożnik ${Format.cm(notch.widthMm)} × ${Format.cm(notch.depthMm)} przy krótkiej krawędzi ciętej, od strony długiej krawędzi ${notch.side === "row1" ? "P" : "W"} (wyrzynarką); sprawdź na miejscu.`;
        }
        if (row.ripped) text += ` Przetnij wzdłuż na szerokość ${Format.cm(row.widthMm)}.`;
        pieces.push({ step: pieces.length, row, role: seg.role, id, pack, variant, source, cut,
          lenMm: seg.lenMm, offsetMm: seg.offsetMm, widthMm: row.widthMm, notch,
          cutShortP: seg.role === "start", cutShortW: seg.role === "end", cutLongW: row.ripped, text });
      }
    }
    return Object.freeze({ pieces, panelsUsed: panelSource.count(), packsOpened: panelSource.packsOpened(), leftoverOffcuts: offcuts });
  }
});

/* ============================================================
 * ConflictDetector – stykające się panele w tym samym wariancie
 * ============================================================ */
const ConflictDetector = Object.freeze({
  detect(pieces, rowCount) {
    const byRow = Array.from({ length: rowCount }, () => []);
    pieces.forEach((p) => byRow[p.row.index].push(p));
    const pairs = [];
    byRow.forEach((row) => {
      for (let i = 1; i < row.length; i++) if (row[i].variant === row[i - 1].variant) pairs.push({ a: row[i - 1], b: row[i], kind: "inRow" });
    });
    for (let r = 1; r < rowCount; r++) {
      for (const a of byRow[r - 1]) for (const b of byRow[r]) {
        const overlap = a.offsetMm < b.offsetMm + b.lenMm && b.offsetMm < a.offsetMm + a.lenMm;
        if (overlap && a.variant === b.variant) pairs.push({ a, b, kind: "betweenRows" });
      }
    }
    const steps = new Set();
    pairs.forEach(({ a, b }) => { steps.add(a.step); steps.add(b.step); });
    return Object.freeze({
      pairs, steps,
      inRow: pairs.filter((p) => p.kind === "inRow").length,
      betweenRows: pairs.filter((p) => p.kind === "betweenRows").length
    });
  }
});

/* ============================================================
 * LayoutPlan – składanie wyniku (niemutowalny, tylko do odczytu)
 * ============================================================ */
function buildLayoutPlan(cfg, settings) {
  const strategy = OffsetStrategyFactory.create(settings.pattern, cfg);
  const variantModel = VariantModelFactory.create(settings.variants);
  const rowPlan = RowPlanner.plan(cfg, strategy);
  const dryRun = PieceAllocator.allocate(rowPlan, new SequentialPackSource(cfg, variantModel), cfg);
  const packsToBuy = Math.ceil(dryRun.panelsUsed * (1 + cfg.purchase.reserveRatio) / cfg.panel.perPack);
  const source = settings.picking === "mixed"
    ? new MixedPackSource(cfg, variantModel, settings.mixPacks, packsToBuy)
    : new SequentialPackSource(cfg, variantModel);
  const allocation = PieceAllocator.allocate(rowPlan, source, cfg);
  const conflicts = ConflictDetector.detect(allocation.pieces, rowPlan.rows.length);
  return Object.freeze({ cfg, settings, strategy, variantModel, rowPlan, packsToBuy, conflicts, ...allocation });
}

