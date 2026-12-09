// Framework-agnostic helpers shared by the Vue and React implementations.
// Internal: not exposed as a package entry point.
export { anchor, type Align, type AnchorOptions, type Placement } from './anchor'
export {
  codeSchema,
  fill,
  format,
  loginLabels,
  magicLinkLabels,
  registerLabels,
  type LoginLabels,
  type MagicLinkLabels,
  type RegisterLabels,
  type Segment,
} from './auth'
export { autosize } from './autosize'
export { matchOptions, moveActive } from './combobox'
export {
  filterCommands,
  groupCommands,
  isApplePlatform,
  isHotkey,
  keyShortcuts,
  nextEnabled,
  searchCommands,
  type CommandEntry,
  type CommandSection,
} from './command-palette'
export { cx } from './cx'
export { acceptsFile, formatSize, sameFile, setFiles } from './files'
export { fold } from './fold'
export { icons, type IconName } from './icons'
export { initials } from './initials'
export { drawerQuery, mainMenuDrawer, type MainMenuDrawer } from './main-menu'
export { clamp, percent } from './math'
export { filterOptions, normalizeOptions, type Option, type OptionObject } from './options'
export {
  collectHeadings,
  createQuickMenu,
  observeHeadings,
  resolveRoot,
  slugify,
  type QuickMenuController,
  type QuickMenuItem,
} from './quick-menu'
export { isEmpty, onInvalid, validate, type Schema, type StandardSchemaV1 } from './schema'
export { toneClasses, type ToneProps } from './tones'
