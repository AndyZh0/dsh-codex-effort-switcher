---
description: "Codex-style model and reasoning-effort selector for the DSH composer."
kind: "package-bundle"
---

# dsh-codex-effort-switcher

English | [中文](README.zh.md)

## Summary

Replaces the composer's model picker with a Codex-style card: the effort label, an opaque segmented effort slider, and the provider-grouped model list. Install the packed archive into a profile and restart; removing the package restores the shipped picker with no residue. The `/model` command, the settings Models page, and the Host selection path stay as shipped, so a switch made in either place is what the other shows next. The card is a second occupant of the composer's single-occupant model slot at `priority: -1`, reading the same per-session `modelDirectories` service, and it provides the `codexModelTiers` client service for plugins that append a tier. The card's header row also carries an Agent Teams switch mirrored from the reset control: the DSH users icon while Team mode is off and the original solid two-person glyph while it is on.

## Table of Contents

- [Install](#install)
- [Use](#use)
- [How it composes with DSH](#how-it-composes-with-dsh)
- [Third-party tiers](#third-party-tiers)
- [Development](#development)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)

-----

<a id="install"></a>
## Install

Build the package inside this directory; development dependencies and artifacts remain here. Use a Node.js version supported by DSH.

```powershell
npm install --ignore-scripts --workspaces=false
npm run build
npm pack
dsh plugin --profile <profile> add "./dsh-codex-effort-switcher-0.3.2.tgz"
```

Alternatively install the absolute `.tgz` path from DSH's plugin manager. Install into the profile you use, and use Desktop's own plugin manager for Desktop: the CLI refuses a profile the application manages. Restart the app afterwards, because a profile without live patch reloading composes the new bundle at boot. This plugin does not install itself into any profile.

<a id="use"></a>
## Use

Click the model chip at the right of the composer. The card opens on the effort face: the current level (blue, with a chevron) above the model name, over one dot per advertised level. Both lines are a single button, and clicking anywhere on it opens the model list. The flat channel carries a solid pill whose edge tracks the knob; the outer stops keep clear of its rounded ends, and the top tier fills exactly that range. Click a dot, or scrub the track horizontally; the circular arrow restores the model's default level. At the model's highest level the pill turns from blue to violet and light-violet motes drift across it from right to left. The 选择模型 face lists each provider group, with a check on the current model. Selecting a model keeps the current level on the same route and takes the target route's default level otherwise.

The users switch in the card's header row turns Agent Teams on and off for the root Session. It mirrors the reset control on the opposite side, uses the DSH users icon while off and the original solid two-person glyph while on; the state is the Session's `agentTeam` projection, so a change made here is what the next Host step uses. Turning it off after a model request opens a DSH confirmation dialog first: disabling Team mode mid-conversation stops the shared task tools and team guidance and can hurt cache reuse and later token cost. A failed save reports through the app toast; the switch is absent in child Sessions and when the profile does not mount `@deepseek-ai/dsh-agent-team`.

The panel stays open while you change anything in it — a level, the model, or the default — so several levels can be compared without reopening it. An outside click dismisses it; Escape leaves the 选择模型 face for the effort face first, then dismisses the panel.

The trigger shows the model name and the level and keeps its shipped accessible name; the composer's compact mode still collapses it to the model glyph. `Esc` leaves a drilled face before closing the card; arrow keys move focus; a rejected selection reports through the app toast, and a catalog that fails to load offers Retry inside the card.

<a id="how-it-composes-with-dsh"></a>
## How it composes with DSH

The composer model seat is a single-occupant slot. This plugin registers a second occupant at `priority: -1`, which shadows the shipped picker without unloading it, and reads the same per-session `modelDirectories` service — so a switch made in either this card or `/model` is what the other shows next, and the Host still receives one `session.selectModel` call. Removing the plugin restores the shipped picker with no residue.

The package declares `engines.dsh: ^0.3.0-rc.1` and compiles against React 19. Its browser half renders through the shared `@deepseek-ai/dsh-client-ui-primitives/client` entry and reads the Session through the standard `useProjection`, `useSession`, `useSessions`, and `useDocumentPortal` props; the `priority: -1` shadowing and the `codexModelTiers` service are unchanged.

Provider headings appear only when more than one provider has models; a single-provider catalog renders a flat list. The card is opaque by design: it uses the theme's selector surface rather than the translucent menu material. There is no search field; the list scrolls.

Uninstalling removes the bundle layer and the card; saved model selections and the session log are untouched.

<a id="third-party-tiers"></a>
## Third-party tiers

The browser half provides the `codexModelTiers` client service (`SeatTierRegistry`). A client plugin can add an effort tier above the model's own levels by injecting the service and registering a `SeatTier` with `id`, `label`, `description`, `available(model)`, `effort(model)`, `active(sessionId)`, and `apply(sessionId, selection, model, select)`. The card appends registered tiers after the shipped efforts; `apply` receives the standard `select` function, so the Host still sees exactly one `session.selectModel`. The top tier gets the violet `data-ultra` skin. Without a contributor the registry is empty and the card is unchanged; removing a contributor removes its tier without touching selections or the session log.

A tier contributor is an ordinary client plugin: it injects the service, registers its tier, and may ship its own Host half for whatever the tier means beyond the effort. The dependency runs one way — the contributor depends on this package, never the reverse.

<a id="development"></a>
## Development

```powershell
npm run typecheck
npm test
node tests/browser-smoke.mjs
```

The first two commands run independently; the switcher test also covers a contributed tier and the Agent Teams switch. The browser smoke packs the plugin, installs it into a throwaway `DSH_HOME` profile through `apps/cli/lib/bin.js`, points a fixture provider at a local model endpoint, boots `dsh web`, and drives Microsoft Edge through the real card — asserting the faces, the slider, viewport fitting, the Agent Teams switch and its disable confirmation, the routed model, and the routed reasoning-effort wire value. It needs `pnpm run build` in the DSH checkout when it runs against a source checkout, and writes ignored evidence under `.runtime/`. To run it against an installed DSH instead (for example Desktop's packaged CLI), point it at that installation:

```powershell
$env:DSH_SMOKE_CLI = "<installation>/node_modules/@deepseek-ai/dsh/lib/bin.js"
$env:DSH_SMOKE_EXE = "<DeepSeek Harness.exe>"
node tests/browser-smoke.mjs
```

With `DSH_SMOKE_EXE` set, the CLI runs through the application's Node runtime (`ELECTRON_RUN_AS_NODE=1`). `DSH_SMOKE_OVERLAY` optionally adds a profile overlay; the checkout's browse-picker overlay is not used in this mode. Published packages exclude tests and development dependencies.

The browser half requires no DSH module beyond the platform seed words it renders through (`react`, `react-dom`, `@deepseek-ai/dsh-client-ui-primitives/client`) and the standard Slot props it receives. It provides the `codexModelTiers` registry that tier contributors inject. The Host entry is an empty marker so the bundle row exists for the client scan.

<a id="model-experience"></a>
## Model Experience

None: this layer adds no model-facing surface. It changes how the composer's model seat renders and how one selection reaches the Host; the `/model` command, the settings Models page, and the single `session.selectModel` call are untouched.

<a id="known-limitations-and-deferred-work"></a>
## Known Limitations and Deferred Work

- The model slot is single-occupant, so two plugins shadowing it at the same priority throw.
- The card is opaque by design and carries no search field.
- Provider headings appear only when more than one provider has models.
- A contributed tier renders above the shipped efforts, and two tiers sharing an `id` throw.
- The Agent Teams switch is root-Session only; a child Session renders the seat without it.
- While this card shadows the shipped seat, other plugins' `conversation.input.model.options` and `.pane` contributions are not rendered; the built-in Agent Teams row is replaced by this native switch.
- Desktop installs go through the desktop application's own plugin manager; the CLI refuses a profile the application manages.
- The bundle is composed at boot, so a profile without live patch reloading needs an application restart.
