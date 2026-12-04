#!/usr/bin/env python3
"""Genera app/src/theme/tokens.ts a partir de design/tokens.css.

Uso:
    python3 scripts/build-tokens.py

React Native no lee variables CSS, así que este script resuelve cada token a su
valor final por modo (Light y Mat) y escribe un módulo TypeScript. No edites
tokens.ts a mano: cambia tokens.css (que a su vez sigue a Figma; ver
scripts/check-tokens.py) y vuelve a ejecutar este script.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = ROOT / "design" / "tokens.css"
OUT = ROOT / "app" / "src" / "theme" / "tokens.ts"

VAR_RE = re.compile(r"var\((--[\w-]+)\)")

# Familia CSS + peso -> nombre de fuente registrado por @expo-google-fonts.
WEIGHT_NAMES = {400: "400Regular", 500: "500Medium", 600: "600SemiBold", 700: "700Bold", 800: "800ExtraBold"}
FAMILY_PREFIX = {"display": "BricolageGrotesque", "ui": "Geist", "mono": "GeistMono"}


def block(css, selector):
    m = re.search(re.escape(selector) + r"\s*{(.*?)}", css, re.S)
    body = re.sub(r"/\*.*?\*/", "", m.group(1), flags=re.S)
    return {k: v.strip() for k, v in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", body)}


def resolve(env, value, depth=0):
    m = VAR_RE.fullmatch(value.strip())
    if m and depth < 20:
        return resolve(env, env[m.group(1)], depth + 1)
    return VAR_RE.sub(lambda mm: resolve(env, env[mm.group(1)], depth + 1), value.strip())


def camel(name):
    parts = name.lstrip("-").split("-")
    return parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:])


def px(value):
    v = value.strip()
    if v == "0":
        return 0
    m = re.fullmatch(r"(-?\d+(?:\.\d+)?)px", v)
    return float(m.group(1)) if m else None


def main():
    css = CSS.read_text()
    light = block(css, ":root")
    mat = {**light, **block(css, '[data-mode="mat"]')}

    def colors(env):
        return {camel(k): resolve(env, v) for k, v in light.items() if k.startswith("--color-")}

    sizes = {}
    for k in light:
        if k.startswith(("--space-", "--radius-", "--size-", "--stroke-", "--icon-", "--touch-")):
            n = px(resolve(light, light[k]))
            if n is not None:
                sizes[camel(k)] = int(n) if n == int(n) else n

    family_of = {}
    for k, v in light.items():
        if k.startswith("--font-"):
            family_of[k] = k.split("-", 3)[-1]  # display | ui | mono

    text = {}
    for k, v in light.items():
        if not k.startswith("--text-"):
            continue
        m = re.fullmatch(r"(\d+)\s+(\d+)px/(\d+)px\s+var\((--font-[\w-]+)\)", v.strip())
        weight, size, line, fam = int(m.group(1)), int(m.group(2)), int(m.group(3)), m.group(4)
        name = k[len("--text-"):]
        tracking = light.get("--tracking-" + name, "0").strip()
        em = float(tracking[:-2]) if tracking.endswith("em") else 0.0
        text[camel(name)] = {
            "fontFamily": f"{FAMILY_PREFIX[family_of[fam]]}_{WEIGHT_NAMES[weight]}",
            "fontSize": size,
            "lineHeight": line,
            "letterSpacing": round(em * size, 2),
        }

    shadows = {camel(k): resolve(light, v) for k, v in light.items() if k.startswith("--shadow-")}

    out = [
        "// GENERADO por scripts/build-tokens.py a partir de design/tokens.css. No editar a mano.",
        "",
        f"export const lightColors = {json.dumps(colors(light), indent=2)} as const;",
        "",
        f"export const matColors: Record<keyof typeof lightColors, string> = {json.dumps(colors(mat), indent=2)};",
        "",
        f"export const size = {json.dumps(sizes, indent=2)} as const;",
        "",
        f"export const text = {json.dumps(text, indent=2)} as const;",
        "",
        f"export const shadow = {json.dumps(shadows, indent=2)} as const;",
        "",
        "export type ColorToken = keyof typeof lightColors;",
        "export type TextToken = keyof typeof text;",
        "",
    ]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(out))
    print(f"Escrito {OUT.relative_to(ROOT)}: {len(colors(light))} colores, {len(sizes)} tamaños, {len(text)} estilos de texto.")


if __name__ == "__main__":
    main()
