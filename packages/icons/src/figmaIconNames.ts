import type { Icon } from '@phosphor-icons/react';
import {
  X,
  Link,
  Columns,
  UsersThree,
  Paperclip,
  Warning,
  SealCheck,
  LinkBreak,
  ArrowsOut,
  Trash,
  Diamond,
  ChatCircle,
  SidebarSimple,
  SpeakerSlash,
  LightningSlash,
  Lightning,
  SpeakerHigh,
  MagnifyingGlassPlus,
  House,
  WarningCircle,
} from '@phosphor-icons/react';
import { Activity, Clear, Dashboard, NotificationCircle, Paper } from './custom/icons';

/**
 * Icon names that exist in the Pixxels Figma file but not in Phosphor, and the icon the code uses for each.
 * Names that Phosphor and Figma share (for example "Calendar") are not listed.
 * Figma icon names are written without spaces (for example "SuccessBadge"), so the same name works in Figma and in code.
 */
export const figmaIconNames: Record<string, Icon> = {
  Close: X,
  Clear,
  Chain: Link,
  Unlink: LinkBreak,
  NotificationCircle,
  Column: Columns,
  Team: UsersThree,
  Dashboard,
  Attachment: Paperclip,
  Warning: WarningCircle,
  WarningTriangle: Warning,
  SuccessBadge: SealCheck,
  Paper,
  Expand: ArrowsOut,
  Delete: Trash,
  Neutral: Diamond,
  Message: ChatCircle,
  SidePanel: SidebarSimple,
  Speaker: SpeakerHigh,
  SpeakerOff: SpeakerSlash,
  Flash: Lightning,
  FlashOff: LightningSlash,
  Zoom: MagnifyingGlassPlus,
  Home: House,
  Activity,
};
