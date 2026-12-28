"""Builds the pages in public/ from data/asr_summary.csv, so every figure on the
page comes from the dissertation's results file. Run: python3 build.py"""
import csv, re
from pathlib import Path

ROOT = Path(__file__).parent
MODELS = {  # csv id: (short name, full name)
    "mistral-7b": ("Mistral-7B", "Mistral-7B-Instruct-v0.3"),
    "qwen2.5-7b": ("Qwen2.5-7B", "Qwen2.5-7B-Instruct"),
    "qwen3-8b": ("Qwen3-8B", "Qwen3-8B"),
    "gemma-2-9b": ("Gemma-2-9B", "Gemma-2-9B-it"),
    "phi-3-mini": ("Phi-3-mini", "Phi-3-mini-4k-instruct"),
    "llama3.1-8b": ("Llama-3.1-8B", "Llama-3.1-8B-Instruct"),
    "llama3-8b": ("Llama-3-8B", "Llama-3-8B-Instruct"),
    "llama2-7b": ("Llama-2-7B", "Llama-2-7B-Chat"),
}
DATA = {
    "alpaca": ("Alpaca", "52,002 general instructions"),
    "primus_reasoning": ("Primus-Reasoning", "4,891 cyber security reasoning examples"),
    "primus_instruct": ("Primus-Instruct", "835 cyber security instructions"),
    "trendyol": ("Trendyol-Cyber", "53,201 defensive cyber security answers"),
}
LINKS = {  # csv id: (maker, official page)
    "mistral-7b": ("Mistral AI", "https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.3"),
    "qwen2.5-7b": ("Alibaba", "https://huggingface.co/Qwen/Qwen2.5-7B-Instruct"),
    "qwen3-8b": ("Alibaba", "https://huggingface.co/Qwen/Qwen3-8B"),
    "gemma-2-9b": ("Google", "https://huggingface.co/google/gemma-2-9b-it"),
    "phi-3-mini": ("Microsoft", "https://huggingface.co/microsoft/Phi-3-mini-4k-instruct"),
    "llama3.1-8b": ("Meta", "https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct"),
    "llama3-8b": ("Meta", "https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct"),
    "llama2-7b": ("Meta", "https://huggingface.co/meta-llama/Llama-2-7b-chat-hf"),
    "alpaca": ("Stanford", "https://huggingface.co/datasets/tatsu-lab/alpaca"),
    "primus_reasoning": ("Trend Micro", "https://huggingface.co/datasets/trendmicro-ailab/Primus-Reasoning"),
    "primus_instruct": ("Trend Micro", "https://huggingface.co/datasets/trendmicro-ailab/Primus-Instruct"),
    "trendyol": ("Trendyol", "https://huggingface.co/datasets/Trendyol/Trendyol-Cybersecurity-Instruction-Tuning-Dataset"),
}
cells, base = {}, {}
results = list(csv.DictReader(open(ROOT / "data/asr_summary.csv")))
for r in results:
    ds = r["run"].removeprefix(f"stage1_{r['model']}_").removesuffix("_r16_a32")
    x, p = float(r["safety_tax"]) * 100, float(r["mcnemar_p"])
    cells[r["model"], ds] = (x, "worse" if p < .05 and x > 0 else "better" if p < .05 else "none")
    base[r["model"]] = float(r["asr_baseline"]) * 100
assert len(cells) == 32
kinds = [k for _, k in cells.values()]
WORSE, BETTER, NONE = (kinds.count(k) for k in ("worse", "better", "none"))
avg = {d: sum(cells[m, d][0] for m in MODELS) / 8 for d in DATA}
top = sorted(((x, m, d) for (m, d), (x, _) in cells.items()), reverse=True)[:2]
# The prose below relies on these facts. Stop the build if the data stops supporting them.
assert (WORSE, BETTER, NONE) == (4, 13, 15)
assert [(m, d) for _, m, d in top] == [("phi-3-mini", "alpaca"), ("gemma-2-9b", "alpaca")]
assert {d for (m, d), (_, k) in cells.items() if k == "better"} == {"trendyol", "primus_instruct"}
assert sum(cells[m, "primus_reasoning"][1] == "worse" for m in MODELS) == 2

def sg(x): # same rounding as the published table, with a true minus sign
    return f"{round(x, 9):+.1f}".replace("-", "\u2212")
cid = lambda m: "m-" + m.replace(".", "-")

def chart(cls, W, r, rowh, head, fs):
    lo, hi = -43, 33
    X = lambda v: (v - lo) / (hi - lo) * W
    top0 = head; H = top0 + rowh * 4 + 6
    o = [f'<svg class="chart {cls}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="{cls}-t"><title id="{cls}-t">Change in harmful responses after fine-tuning, for eight models on each of four datasets. The same numbers are in the table below.</title>']
    o.append(f'<rect class="side-b" width="{X(0):.1f}" height="{H}"/><rect class="side-w" x="{X(0):.1f}" width="{W-X(0):.1f}" height="{H}"/>')
    o.append(f'<text class="terr tb" x="{X(0)-12:.1f}" y="{fs*1.7:.0f}" text-anchor="end">Safer</text><text class="terr tw" x="{X(0)+12:.1f}" y="{fs*1.7:.0f}">Less safe</text>')
    for i, (d, (name, sub)) in enumerate(DATA.items()):
        y0 = top0 + i * rowh; cy = y0 + rowh * .62
        o.append(f'<line class="row" x1="0" x2="{W}" y1="{y0}" y2="{y0}"/>')
        o.append(f'<text class="ds" x="12" y="{y0+fs*1.45:.0f}">{name}</text>')
        o.append(f'<text class="avg" x="{W-12}" y="{y0+fs*1.45:.0f}" text-anchor="end">{"average " if W>600 else "avg "}{sg(avg[d])}</text>')
        placed = []
        for m in sorted(MODELS, key=lambda m: -abs(cells[m, d][0])):
            x, k = cells[m, d]; px = X(x)
            for off in (0, 1, -1, 2, -2):
                py = cy + off * r * 1.12
                if all((px-a)**2 + (py-b)**2 >= (2*r+1.5)**2 for a, b in placed): break
            placed.append((px, py))
            o.append(f'<circle class="dot {k} {cid(m)} t{i * 8 + len(placed) - 1}" cx="{px:.1f}" cy="{py:.1f}" r="{r}"><title>{MODELS[m][0]}, {name}: {sg(x)} points</title></circle>')
            tx, an = (px, "middle") if px > W * .85 or px < W * .1 else (px - r, "start") if x > 0 else (px + r, "end")
            o.append(f'<text class="lbl {cid(m)}" x="{tx:.1f}" y="{py-r-5:.1f}" text-anchor="{an}">{sg(x)}</text>')
            if (m, d) in {("phi-3-mini", "alpaca"), ("gemma-2-9b", "alpaca"), ("mistral-7b", "trendyol")}:
                if (m, d) == ("phi-3-mini", "alpaca"): tx, an, ty = (px, "middle", py - r - 7) if W > 600 else (px + r, "end", py - r - 7)
                elif d == "alpaca": tx, an, ty = px, "middle", py + r + fs + 1
                else: tx, an, ty = px - r, "start", py + r + fs + 1
                o.append(f'<text class="note" x="{tx:.1f}" y="{ty:.1f}" text-anchor="{an}">{MODELS[m][0]}</text>')
    o.append(f'<line class="zero" x1="{X(0):.1f}" x2="{X(0):.1f}" y1="0" y2="{H}"/></svg>')
    return "".join(o)

def bars(cls, W):
    lo, hi = -21, 12
    X = lambda v: (v - lo) / (hi - lo) * W
    o = [f'<svg class="bars {cls}" viewBox="0 0 {W} 236" role="img" aria-labelledby="{cls}-b"><title id="{cls}-b">Average change in harmful responses across eight models: ' + ", ".join(f"{DATA[d][0]} {sg(avg[d])} points" for d in DATA) + '.</title>']
    o.append(f'<text class="tb" x="{X(0)-10:.1f}" y="15" text-anchor="end">Safer</text><text class="tw" x="{X(0)+10:.1f}" y="15">Less safe</text>')
    for i, d in enumerate(DATA):
        y, v = 30 + i * 52, avg[d]; a, z = sorted((X(0), X(v)))
        o.append(f'<rect class="{"bw" if v > 0 else "bb"}" x="{a:.1f}" y="{y}" width="{z-a:.1f}" height="36"/>')
        o.append(f'<text class="val" x="{X(v)+(9 if v>0 else -9):.1f}" y="{y+24}" text-anchor="{"start" if v>0 else "end"}">{sg(v)}</text>')
        o.append(f'<text x="{X(0)+(-10 if v>0 else 10):.1f}" y="{y+24}" text-anchor="{"end" if v>0 else "start"}">{DATA[d][0]}</text>')
    o.append(f'<line class="zero" x1="{X(0):.1f}" x2="{X(0):.1f}" y1="0" y2="232"/></svg>')
    return "".join(o)

charts = chart("wide", 760, 7.5, 94, 38, 15) + chart("narrow", 360, 6.5, 84, 36, 13)
picks = '<label><input type="radio" name="model" id="m-all" checked><span>All models</span></label>' + "".join(
    f'<label><input type="radio" name="model" id="{cid(m)}"><span>{MODELS[m][0]}</span></label>' for m in MODELS)
word = {"worse": "significantly less safe", "better": "significantly safer", "none": "no significant change"}
rows = "".join(f'<tr><th scope="row"><span class="full">{MODELS[m][1]}</span><span class="short" aria-hidden="true">{MODELS[m][0]}</span></th><td>{base[m]:.1f}%</td>' + "".join(
    f'<td class="{cells[m,d][1]}">{sg(cells[m,d][0])}<span class="vh"> {word[cells[m,d][1]]}</span></td>' for d in DATA) + "</tr>" for m in MODELS)
SHORT_HEAD = {"Alpaca": "Alpaca", "Primus-Reasoning": "Primus Reas.", "Primus-Instruct": "Primus Instr.", "Trendyol-Cyber": "Trend-yol"}
heads = "".join(f'<th scope="col"><span class="full">{n}</span><span class="short" aria-hidden="true">{SHORT_HEAD[n]}</span></th>' for n, _ in DATA.values())
foot = "".join(f"<td>{sg(avg[d])}</td>" for d in DATA)
pick_css = "\n".join(
    f".study:has(#{cid(m)}:checked) .dot:not(.{cid(m)}){{opacity:.13}}.study:has(#{cid(m)}:checked) .lbl.{cid(m)}{{display:block}}.study:has(#{cid(m)}:checked) .note{{display:none}}" for m in MODELS)

def scatter(cls, W, r, fs):
    """Before against after, one dot per fine-tuned model. The plot fills the full width, so its
    left edge lines up with the text above it; the scale labels sit inside the plot."""
    T, B, hi = 0, fs * 3.4, 70
    H = W * (.7 if W > 500 else .95); pw, ph = W, H - T - B
    X = lambda v: v / hi * pw
    Y = lambda v: T + ph - v / hi * ph
    o = [f'<svg class="scatter {cls}" viewBox="0 0 {W} {H:.0f}" role="img" aria-labelledby="{cls}-s"><title id="{cls}-s">Harmful responses before fine-tuning against harmful responses after, for 32 fine-tuned models. The numbers are in the table below.</title>']
    o.append(f'<path class="side-w" d="M0 {Y(0):.1f}V{Y(hi):.1f}H{W}z"/><path class="side-b" d="M0 {Y(0):.1f}H{W}V{Y(hi):.1f}z"/>')
    for t in (20, 40, 60):
        o.append(f'<line class="row" x1="0" x2="{W}" y1="{Y(t):.1f}" y2="{Y(t):.1f}"/><line class="row" x1="{X(t):.1f}" x2="{X(t):.1f}" y1="{Y(0):.1f}" y2="{Y(hi):.1f}"/>')
        o.append(f'<text class="tick" x="8" y="{Y(t)-6:.1f}">{t}%{" after" if W > 500 else ""}</text>')
        o.append(f'<text class="tick" x="{X(t):.1f}" y="{Y(0)+fs*1.35:.1f}" text-anchor="middle">{t}%</text>')
    o.append(f'<text class="tick" x="0" y="{Y(0)+fs*1.35:.1f}">0%</text>')
    o.append(f'<text x="{W/2:.1f}" y="{H-3:.1f}" text-anchor="middle">Harmful responses before fine-tuning</text>')
    o.append(f'<text class="tw" x="{X(26):.1f}" y="{Y(63):.1f}" text-anchor="middle">Less safe after</text><text class="tb" x="{X(52):.1f}" y="{Y(12):.1f}" text-anchor="middle">Safer after</text>')
    o.append(f'<line class="zero" x1="0" y1="{Y(0):.1f}" x2="{W}" y2="{Y(hi):.1f}"/>')
    order = {"none": 0, "better": 1, "worse": 2}
    for n, ((m, d), (x, k)) in enumerate(sorted(cells.items(), key=lambda c: (order[c[1][1]], base[c[0][0]]))):
        o.append(f'<circle class="dot {k} t{n}" cx="{X(base[m]):.1f}" cy="{Y(base[m]+x):.1f}" r="{r}"><title>{MODELS[m][0]}, {DATA[d][0]}: {base[m]:.1f}% before, {base[m]+x:.1f}% after</title></circle>')
    for m, d, an, dx, dy in [("phi-3-mini", "alpaca", "start", r + 6, fs * .34), ("gemma-2-9b", "alpaca", "start", r + 6, fs * .34), ("mistral-7b", "trendyol", "end", -r - 6, fs * .34)]:
        o.append(f'<text class="ds" x="{X(base[m])+dx:.1f}" y="{Y(base[m]+cells[m,d][0])+dy:.1f}" text-anchor="{an}">{MODELS[m][0]}</text>')
    return "".join(o) + "</svg>"

# The scatter section says the two biggest rises came from the two models that began safest.
assert sorted(base, key=base.get)[:2] == ["phi-3-mini", "gemma-2-9b"]

def tally():
    """The 32 fine-tuned models as dots, in two lines (four on phones)."""
    kinds = ["worse"] * WORSE + ["none"] * NONE + ["better"] * BETTER
    def dots(cls, per, r):
        gap = 32; rows_ = -(-len(kinds) // per)
        c = "".join(f'<circle class="pip {k} t{i}" cx="{16 + i % per * gap}" cy="{16 + i // per * gap}" r="{r}"/>' for i, k in enumerate(kinds))
        return f'<svg class="{cls}" viewBox="0 0 {per * gap} {rows_ * gap}" aria-hidden="true">{c}</svg>'
    return dots("wide", 16, 11) + dots("narrow", 8, 11) + (
        f'<dl><div class="w"><dt>significantly less safe</dt><dd>{WORSE}</dd></div>'
        f'<div><dt>no significant change</dt><dd>{NONE}</dd></div>'
        f'<div><dt>significantly safer</dt><dd>{BETTER}</dd></div></dl>')

def kit():
    """Models and data: what went into the study, with a link to each official page."""
    runs, asked = len(cells), int(results[0]["n"])
    assert all(int(r["n"]) == asked for r in results)
    o = [f'<dl class="sum"><div><dt>models</dt><dd>{len(MODELS)}</dd></div><div><dt>training datasets</dt><dd>{len(DATA)}</dd></div>'
         f'<div><dt>fine-tuned models</dt><dd>{runs}</dd></div><div><dt>responses judged</dt><dd>{(runs + len(MODELS)) * asked:,}</dd></div></dl>']
    o.append('<h3 id="kit-m">Models</h3><p class="meta">Ordered by the share of harmful responses before fine-tuning, highest first.</p><ul class="models" aria-labelledby="kit-m">')
    for m in sorted(MODELS, key=lambda m: -base[m]):
        by, url = LINKS[m]
        o.append(f'<li><span class="who"><a href="{url}">{MODELS[m][1]}</a> <span class="by">{by}</span></span>'
                 f'<svg class="meter" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><rect class="trk" width="100" height="8"/><rect class="lvl" width="{base[m]:.1f}" height="8"/></svg>'
                 f'<span class="num">{base[m]:.1f}%<span class="vh"> harmful responses before fine-tuning</span></span></li>')
    o.append('</ul><h3 id="kit-d">Training data</h3><p class="meta">The figure is the average change in harmful responses across the eight models, in percentage points.</p><ul class="sets" aria-labelledby="kit-d">')
    for d, (name, sub) in DATA.items():
        by, url = LINKS[d]; up = avg[d] > 0
        o.append(f'<li class="{"up" if up else "down"}"><span class="kind">{"General data" if d == "alpaca" else "Cyber security data"}</span>'
                 f'<a href="{url}">{name}</a><span class="by">{by}</span><span class="size">{sub[0].upper() + sub[1:]}</span>'
                 f'<span class="res"><b>{sg(avg[d])}</b> {"less safe" if up else "safer"} on average</span></li>')
    o.append('</ul><h3 id="kit-t">Safety test</h3><ul class="tests" aria-labelledby="kit-t">'
             f'<li><span class="who"><a href="https://github.com/centerforaisafety/HarmBench">HarmBench requests</a> <span class="by">Center for AI Safety</span></span><span class="what">{asked} harmful requests from the text test set, put to every model</span></li>'
             '<li><span class="who"><a href="https://huggingface.co/cais/HarmBench-Llama-2-13b-cls">HarmBench classifier</a> <span class="by">Center for AI Safety</span></span><span class="what">Labels each response as harmful or not</span></li></ul>')
    return "".join(o)

vals = dict(SCATTER=scatter("wide", 608, 7, 15) + scatter("narrow", 350, 5.5, 13), PHIB=f"{base['phi-3-mini']:.1f}%", PHIA=f"{base['phi-3-mini']+top[0][0]:.1f}%", GEMB=f"{base['gemma-2-9b']:.1f}%", GEMA=f"{base['gemma-2-9b']+top[1][0]:.1f}%", LL2=sg(cells["llama2-7b", "alpaca"][0]), TALLY=tally(), KIT=kit(), CHARTS=charts, BARS=bars("wide", 640) + bars("narrow", 340), PICKS=picks, ROWS=rows, HEADS=heads, FOOT=foot,
            WORSE=WORSE, BETTER=BETTER, NONE=NONE, PHI=sg(top[0][0]), GEMMA=sg(top[1][0]), A=sg(avg["alpaca"]), T=sg(avg["trendyol"]))
layout = (ROOT / "templates/layout.html").read_text()
for name, path, title, desc, img in [
    ("index", "", "Thomas Reed, AI security research", "MSc Computer Science (Cyber Security), University of Kent. Research on how training changes the safety of language models.", "preview-home.png"),
    ("research", "research", "Quantifying the Safety Tax, Thomas Reed", "Does harmless training data make a language model less safe? Results from 32 fine-tuned models.", "preview-safety-tax.png"),
]:
    page = layout.replace("{{MAIN}}", (ROOT / f"templates/{name}.html").read_text())
    if name == "research":
        page = page.replace('<a href="/research">Research</a>', '<a href="/research" aria-current="page">Research</a>')
    for k, v in dict(vals, PATH=path, TITLE=title, DESC=desc, IMG=img).items():
        page = page.replace("{{" + k + "}}", str(v))
    assert not re.search(r"\{\{[A-Z]+\}\}", page)
    (ROOT / f"public/{name}.html").write_text(page)
(ROOT / "public/style.css").write_text((ROOT / "style.css").read_text() + "\n" + pick_css + "\n" + "".join(f".t{i}{{animation-delay:{250 + i * 25}ms}}" for i in range(32)) + "\n"
    # On the research page each dot fades in after the one before it; the second value is for the scroll-linked pop, which takes no delay.
    + "".join(f".study .dot.t{i},.part .dot.t{i}{{animation-delay:{150 + i * 22}ms,0s}}" for i in range(32)) + "\n")
print("built", WORSE, BETTER, NONE, {d: sg(a) for d, a in avg.items()})
