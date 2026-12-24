# DESIGN.md — Operational Web App Design Spec
Components read semantic tokens only, never raw hex.
Surfaces: 3 levels. Text: 4 levels. Borders: 2 weights, hairlines.
One accent (<5% of screen) with hover/active/on-accent states.
Radius scale: button < input < card < sheet. Type: clean system font,
hierarchy by weight/size/colour, tabular numerals, text-wrap balance/pretty.
Contrast >=4.5:1 for every text pair, light and dark, worst-case accents.
Every theme complete in light AND dark; a theme is new token values,
same structure. Dark is re-tuned, never simply inverted.
Active states are inseparable foreground/background pairs.
Touch targets >=44px. Thin-stroke line icons, no emoji decoration.
No rainbow gradients, no thick left-accent cards, no filler content.
Dense lists: search + filters + sort + result counts, cards and table views.
States: skeleton, empty with next action, error with retry, offline told
truthfully. Keyboard: Ctrl/Cmd+K global search, / focuses page search,
Esc closes the top overlay, visible focus ring always.
