# Patterns
## Dense tables (headless-state lesson)
Separate row-model state (sort/filter/group/paginate/select) from markup.
Sortable headers: scope=col, aria-sort, keyboard Enter/Space, visible arrow.
Always show result counts; preserve scroll place while data updates.
## Search
Ctrl/Cmd+K global command search; / focuses the visible page search;
never steal typing; Esc closes the top overlay and returns focus.
## States
Skeleton while loading, empty state with one next action, error with retry,
offline pill that tells the truth, back-online confirmation that fades.
## PWA honesty
Precache the shell, network-first for data, stale-while-revalidate for
assets, versioned caches, delete stale caches, prompt on waiting updates.
## Accessibility
Labels on icon-only buttons, focus-visible ring, contrast pairs tested
inactive/hover/active, reduced-motion respected, lazy-load images.
