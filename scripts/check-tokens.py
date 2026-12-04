#!/usr/bin/env python3
"""Compara las variables de Figma con design/tokens.css.

Uso:
    python3 scripts/check-tokens.py

Lee design/figma-variables.txt, una copia de las variables de Figma con este formato
(una por línea):

    Colección|nombre en Figma|sintaxis WEB|valor modo 1|valor modo 2...

Un valor que empieza con @ es un alias a otra variable, por su sintaxis WEB.
Primitives tiene un modo (Value); Semantic tiene dos (Light, Mat), que en CSS son
:root y [data-mode="mat"].

Para actualizar la copia, ejecuta en Figma (use_figma o la consola de un plugin):

    const cols = await figma.variables.getLocalVariableCollectionsAsync();
    const vars = await figma.variables.getLocalVariablesAsync();
    const byId = Object.fromEntries(vars.map(v => [v.id, v]));
    const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255)
      .toString(16).padStart(2, '0')).join('');
    const fmt = x => x && x.type === 'VARIABLE_ALIAS'
      ? '@' + byId[x.id].codeSyntax.WEB : (typeof x === 'object' ? hex(x) : x);
    return cols.flatMap(c => c.variableIds.map(id => byId[id]).map(v =>
      [c.name, v.name, v.codeSyntax.WEB || '-',
       ...c.modes.map(m => fmt(v.valuesByMode[m.modeId]))].join('|'))).join('\\n');

Revisa:
  1. Dos variables de Figma con la misma sintaxis WEB (en CSS una pisaría a la otra).
  2. Variables de Figma que no existen en tokens.css.
  3. Valores distintos, resueltos hasta el valor final, en cada modo.
  4. Tokens de tokens.css sin variable en Figma (excepto los que vienen de estilos:
     tipografía, tracking y sombras).

Sale con código 1 si encuentra algo, para poder usarlo en CI.
"""
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = ROOT / "design" / "tokens.css"
FIGMA = ROOT / "design" / "figma-variables.txt"

# Tokens que en Figma son estilos (texto, efectos), no variables.
FROM_STYLES = ("--font-", "--text-", "--tracking-", "--variation-", "--shadow-")

VAR_RE = re.compile(r"var\((--[\w-]+)\)")


def parse_block(css, selector):
    m = re.search(re.escape(selector) + r"\s*{(.*?)}", css, re.S)
    if not m:
        sys.exit(f"No encontré el bloque {selector} en {CSS}")
    body = re.sub(r"/\*.*?\*/", "", m.group(1), flags=re.S)
    return {k: v.strip() for k, v in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", body)}


def resolve(env, value, depth=0):
    m = VAR_RE.fullmatch(value.strip())
    if m and depth < 20:
        name = m.group(1)
        if name not in env:
            return f"<{name} no definido>"
        return resolve(env, env[name], depth + 1)
    return value.strip()


def normalize(value):
    v = value.strip().lower()
    if re.fullmatch(r"-?\d+(\.\d+)?", v):
        return "0" if float(v) == 0 else f"{v}px"
    if v == "0px":
        return "0"
    return v


def main():
    css = CSS.read_text()
    light = parse_block(css, ":root")
    mat = {**light, **parse_block(css, '[data-mode="mat"]')}

    figma = []
    by_syntax = defaultdict(list)
    for n, line in enumerate(FIGMA.read_text().splitlines(), 1):
        if not line.strip():
            continue
        col, name, syntax, *values = line.split("|")
        m = VAR_RE.fullmatch(syntax)
        if not m:
            figma.append((col, name, None, values, n))
            continue
        figma.append((col, name, m.group(1), values, n))
        by_syntax[m.group(1)].append(f"{col}/{name}")

    figma_env = {}
    for col, name, css_name, values, _ in figma:
        if css_name and col == "Primitives":
            figma_env[css_name] = values[0]

    def figma_value(raw):
        if raw.startswith("@"):
            m = VAR_RE.fullmatch(raw[1:])
            target = m.group(1) if m else raw[1:]
            return figma_env.get(target, f"<{target} sin primitiva>")
        return raw

    problems = defaultdict(list)

    for css_name, owners in by_syntax.items():
        if len(owners) > 1:
            problems["Sintaxis WEB repetida en Figma"].append(f"{css_name}: {', '.join(owners)}")

    for col, name, css_name, values, n in figma:
        if css_name is None:
            problems["Variable de Figma sin sintaxis WEB"].append(f"{col}/{name} (línea {n})")
            continue
        if css_name not in light:
            problems["En Figma, falta en tokens.css"].append(f"{css_name} ({col}/{name})")
            continue
        modes = [("Value", light)] if col == "Primitives" else [("Light", light), ("Mat", mat)]
        for (mode, env), raw in zip(modes, values):
            want = normalize(figma_value(raw))
            have = normalize(resolve(env, env[css_name]))
            if want != have:
                problems["Valor distinto"].append(
                    f"{css_name} [{mode}]: tokens.css={have}  Figma {col}/{name}={want}")

    for css_name in light:
        if css_name not in by_syntax and not css_name.startswith(FROM_STYLES):
            problems["En tokens.css, sin variable en Figma"].append(css_name)

    checked = sum(1 for f in figma if f[2])
    if not problems:
        print(f"OK: {checked} variables de Figma coinciden con tokens.css.")
        return 0
    for title, items in problems.items():
        print(f"\n{title} ({len(items)}):")
        for item in items:
            print(f"  - {item}")
    print(f"\n{sum(len(v) for v in problems.values())} problema(s) en {checked} variables.")
    return 1


if __name__ == "__main__":
    sys.exit(main())
