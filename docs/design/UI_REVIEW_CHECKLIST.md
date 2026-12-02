# UI & UX Self-Review Checklist

Used by AI agents during **Step 6 (Visual Self-Review)** after running `npm run ui:snap`. Inspect both `mobile-375` (`375×812`) and `desktop-1280` (`1280×800`) screenshots alongside `docs/design/references/*.png`.

---

## 10-Point Verification Rubric

| # | Criterion | Pass Condition |
|---|---|---|
| 1 | **Visual Hierarchy** | One clear focal element per viewport; heading, subtext, and price/metadata have distinct weight and contrast. |
| 2 | **CTA Visibility** | Primary quote action (**Zalo** `#0068FF` / **Hotline**) is visible above the fold or in a non-overlapping sticky bar. |
| 3 | **Mobile Tap Targets (375px)** | Interactive buttons, chips, and links have comfortable hit areas (target `>= 40px–44px` height, adequate spacing). |
| 4 | **Contrast on Glass & Photos** | Text over `.glass-nav`, `.glass-surface`, `.glass-surface-dark`, or hero images is effortlessly readable; no nested `backdrop-blur-*`. |
| 5 | **Zero Horizontal Overflow** | `document.documentElement.scrollWidth <= window.innerWidth` at both `375px` and `1280px`; no clipped cards or tables. |
| 6 | **Spacing & Radius Consistency** | Uses the 4-tier radius scale (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full`) and consistent section/grid gaps. |
| 7 | **Alignment with References** | Visual tone matches `docs/design/references/*.png` (Crafted Navy Glassmorphism + crisp white/slate cards). |
| 8 | **All 5 UI States Handled** | `default`, `loading` (`Skeleton`/`Loading`), `empty` (`EmptyState`), `error`, and `mobile 375px` layouts are verified. |
| 9 | **Domain & Slop Guardrails** | No public cart/checkout triggers, no AI emojis (`✨`, `🚀`, `🤖`), no rainbow gradients, no raw `alert()`/`confirm()`. |
| 10 | **Runtime Cleanliness** | Zero `console.error` / `pageerror`, no broken images (`naturalWidth > 0`), and all internal links resolve to valid routes. |

---

## Review Loop Rule

- If any item fails, fix the component, re-run `npm run harness:quick` and `npm run ui:snap`, and re-inspect the updated PNG.
- Maximum **2 self-review fix loops** before reporting remaining trade-offs or blockers to the user.
