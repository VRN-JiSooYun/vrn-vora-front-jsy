# VORA + Mol\* Repo

## File Structure

- 🗁 **./.husky** - git hooks
- 🗁 **./.vscode** - VSCode Workspace & Settings
- 🗁 **./** - django app codes
- 🗁 **./static/vora** - build artifacts of vrn-vora-front for django app
- 🗁 **vrn-vora-front** - pnpm monorepo of VORA Frontend
  - 🗁 **apps**
    - 🗁 **vora-in-vgw** - VORA WebApp for vgw (`@vrn-vora-front/apps-vora-in-vgw`)
  - 🗁 **components**
    - 🗁 **base** - Common & Layout Components (`@vrn-vora-front/components-base`)
    - 🗁 **molstar** - Mol\* Wrapper for VORA (`@vrn-vora-front/components-molstar`)
- 🗁 **vrn-vora-back** - VORA Backend with bun

## Etcs

- 💾 **FRONT_DEPS_LICENSES.md** - List of direct dependencies for VORA Front Apps (must be written out by hand)
