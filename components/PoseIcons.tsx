/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

// Common style for all stick-figure icons
const commonProps: React.SVGProps<SVGSVGElement> = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "3",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

// Base components for reusability
const StickFigureHead = () => <circle cx="32" cy="14" r="6" />;
const StickFigureTorso = () => <path d="M32 20v18" />;
const StickFigureLegs = () => <><path d="M32 38 l-8 18" /><path d="M32 38 l8 18" /></>;

const HandsOnHipsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <StickFigureHead />
    <StickFigureTorso />
    <StickFigureLegs />
    <path d="M22 38 l-10 -4 l4 -12" />
    <path d="M42 38 l10 -4 l-4 -12" />
  </svg>
);

const ThreeQuarterViewIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <g transform="translate(-2, 0)">
      <StickFigureHead />
      <path d="M32 20v18" />
      <path d="M32 38 l-6 18" />
      <path d="M32 38 l10 18" />
      <path d="M32 26 l-12 8" />
      <path d="M32 26 l10 -1 l10 12" />
    </g>
  </svg>
);

const SideProfileViewIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <circle cx="36" cy="14" r="6" />
    <path d="M32 20v18" />
    <path d="M32 38 l-2 18" />
    <path d="M32 38 l6 18" />
    <path d="M32 28 l10 -4" />
    <path d="M32 28 l-2 12" />
  </svg>
);

const BackViewIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <StickFigureHead />
    <StickFigureTorso />
    <StickFigureLegs />
    <path d="M32 26 l-12 10" />
    <path d="M32 26 l12 10" />
  </svg>
);

const WalkingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <StickFigureHead />
    <path d="M32 20 v18" />
    <path d="M32 38 l-8 18" />
    <path d="M32 38 l12 -2 l-4 20" />
    <path d="M32 28 l-10 6" />
    <path d="M32 28 l12 4" />
  </svg>
);

const JumpingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <g transform="translate(0, -4)">
      <StickFigureHead />
      <path d="M32 20v14" />
      <path d="M32 34 l-10 4" />
      <path d="M32 34 l10 4" />
      <path d="M32 24 l-14 2" />
      <path d="M32 24 l14 2" />
    </g>
    <path d="M20 58 h24" strokeDasharray="6 4" />
  </svg>
);

const HandsInPocketsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <StickFigureHead />
    <StickFigureTorso />
    <StickFigureLegs />
    <path d="M32 26 l-10 8 l-2 -8" />
    <path d="M32 26 l10 8 l2 -8" />
  </svg>
);

const LeaningIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <path d="M12 4 v56" />
    <g transform="translate(8, 0) rotate(10, 32, 32)">
      <StickFigureHead />
      <StickFigureTorso />
      <path d="M32 38 l-8 18" />
      <path d="M32 38 l4 18" />
      <path d="M32 28 l-12 2" />
      <path d="M32 28 l10 8" />
    </g>
  </svg>
);

const ArmsCrossedIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <StickFigureHead />
    <StickFigureTorso />
    <StickFigureLegs />
    <path d="M22 24 l20 8" />
    <path d="M42 24 l-20 8" />
  </svg>
);

const OverShoulderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <g transform="translate(4, 0)">
      <circle cx="28" cy="14" r="6" />
      <path d="M32 20v18" />
      <path d="M32 38 l-8 18" />
      <path d="M32 38 l8 18" />
      <path d="M32 28 l-10 -2" />
      <path d="M32 28 l10 10" />
    </g>
  </svg>
);

const SittingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    {/* Stool */}
    <path d="M20 42 h24" />
    <path d="M24 42 v14" />
    <path d="M40 42 v14" />
    <path d="M28 49 h8" />
    {/* Figure */}
    <g transform="translate(0, -6)">
        <StickFigureHead />
        <path d="M32 20 v18" />
        <path d="M32 38 l-8 8 h16 l-8 -8" />
        <path d="M32 26 l-12 6" />
        <path d="M32 26 l12 6" />
    </g>
  </svg>
);

const RunningIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <g transform="rotate(-15, 32, 32)">
        <StickFigureHead />
        <path d="M32 20 v18" />
        <path d="M32 38 l-10 14" />
        <path d="M32 38 l12 -6 l-2 16" />
        <path d="M32 26 l10 10" />
        <path d="M32 26 l-12 -4" />
    </g>
  </svg>
);

const WalkingAwayIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...commonProps} {...props}>
    <StickFigureHead />
    <path d="M32 20v18" />
    <path d="M32 38 l8 18" />
    <path d="M32 38 l-12 -2 l4 20" />
    <path d="M32 28 l10 6" />
    <path d="M32 28 l-12 4" />
  </svg>
);

export const POSE_ICONS: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  "Full frontal view, hands on hips": HandsOnHipsIcon,
  "Slightly turned, 3/4 view": ThreeQuarterViewIcon,
  "Side profile view": SideProfileViewIcon,
  "Back view of the outfit": BackViewIcon,
  "Walking towards camera": WalkingIcon,
  "Jumping in the air, mid-action shot": JumpingIcon,
  "Hands in pockets, casual stance": HandsInPocketsIcon,
  "Leaning against a wall": LeaningIcon,
  "Arms crossed, looking confident": ArmsCrossedIcon,
  "Looking over the shoulder": OverShoulderIcon,
  "Sitting on a stool": SittingIcon,
  "Running, side profile action shot": RunningIcon,
  "Walking away from camera": WalkingAwayIcon,
};