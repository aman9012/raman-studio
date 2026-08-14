import { Variants } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT = {
  once: true,
  amount: 0.45,
};

/* -------------------------------- */
/* Fade Up */
/* -------------------------------- */

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Fade Left */
/* -------------------------------- */

export const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -70,
  },

  show: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Fade Right */
/* -------------------------------- */

export const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: 70,
  },

  show: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Scale */
/* -------------------------------- */

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },

  show: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Image Reveal */
/* -------------------------------- */

export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.06,
  },

  show: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 1.2,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Text Reveal */
/* -------------------------------- */

export const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.75,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Stagger Container */
/* -------------------------------- */

export const staggerContainer: Variants = {
  hidden: {},

  show: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.18,
    },
  },
};

/* -------------------------------- */
/* Stagger Item */
/* -------------------------------- */

export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.75,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Card Reveal */
/* -------------------------------- */

export const cardReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.98,
  },

  show: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 0.85,
      ease: EASE,
    },
  },
};

/* -------------------------------- */
/* Section Fade */
/* -------------------------------- */

export const sectionFade: Variants = {
  hidden: {
    opacity: 0,
  },

  show: {
    opacity: 1,

    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};