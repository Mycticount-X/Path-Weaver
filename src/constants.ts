import {
  FaBolt, FaFire, FaStar, FaShieldAlt, FaDragon, FaGem, FaCrown,
  FaSkull, FaMagic, FaLeaf, FaSnowflake, FaSun, FaMoon, FaWind,
  FaHeart, FaEye, FaBrain, FaFistRaised, FaRunning, FaArrowUp,
  FaCrosshairs, FaAtom, FaFeather, FaAnchor, FaGlobe, FaFlask,
} from "react-icons/fa";
import { GiSwordWound, GiCrystalBall, GiWizardStaff, GiSpellBook } from "react-icons/gi";
import type { RarityConfig, RarityType, FormState } from "./types";

export const ICONS = {
  FaBolt, FaFire, FaStar, FaShieldAlt, FaDragon, FaGem, FaCrown,
  FaSkull, FaMagic, FaLeaf, FaSnowflake, FaSun, FaMoon, FaWind,
  FaHeart, FaEye, FaBrain, FaFistRaised, FaRunning, FaArrowUp,
  FaCrosshairs, FaAtom, FaFeather, FaAnchor, FaGlobe, FaFlask,
  GiSwordWound, GiCrystalBall, GiWizardStaff, GiSpellBook,
};

export const RARITIES: Record<RarityType, RarityConfig> = {
  Common:    { color: "#9ca3af", glow: "#9ca3af55", label: "Common",    ring: "#6b7280" },
  Uncommon:  { color: "#22c55e", glow: "#22c55e55", label: "Uncommon",  ring: "#16a34a" },
  Rare:      { color: "#3b82f6", glow: "#3b82f655", label: "Rare",      ring: "#2563eb" },
  Epic:      { color: "#a855f7", glow: "#a855f755", label: "Epic",      ring: "#9333ea" },
  Legendary: { color: "#f59e0b", glow: "#f59e0b55", label: "Legendary", ring: "#d97706" },
  Mythic:    { color: "#ef4444", glow: "#ef444455", label: "Mythic",    ring: "#dc2626" },
};

export const DEFAULT_FORM: FormState = {
  title: "", description: "", rarity: "Common", icon: "FaBolt", parents: [],
};