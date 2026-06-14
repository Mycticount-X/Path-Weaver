export type RarityType = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Mythic";

export type IconName = "FaBolt" | "FaFire" | "FaStar" | "FaShieldAlt" | "FaDragon" | "FaGem" | "FaCrown" | "FaSkull" | "FaMagic" | "FaLeaf" | "FaSnowflake" | "FaSun" | "FaMoon" | "FaWind" | "FaHeart" | "FaEye" | "FaBrain" | "FaFistRaised" | "FaRunning" | "FaArrowUp" | "FaCrosshairs" | "FaAtom" | "FaFeather" | "FaAnchor" | "FaGlobe" | "FaFlask" | "GiSwordWound" | "GiCrystalBall" | "GiWizardStaff" | "GiSpellBook";

export interface RarityConfig {
  color: string;
  glow: string;
  label: string;
  ring: string;
}

export interface SkillNodeData {
  id: string;
  title: string;
  description: string;
  rarity: RarityType;
  icon: IconName;
  parents: string[];
  x: number;
  y: number;
}

export interface FormState {
  title: string;
  description: string;
  rarity: RarityType;
  icon: IconName;
  parents: string[];
}

export interface DragRefData {
  startX: number;
  startY: number;
  nodes: { id: string; initialX: number; initialY: number }[]; 
}

export interface CameraState {
  x: number;
  y: number;
  scale: number;
}

export interface SelectionBox {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}