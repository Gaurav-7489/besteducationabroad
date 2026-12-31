export type Level = "foundation" | "bachelor" | "master" | "diploma" | "doctorate";

/** `title` is what the student picks; `detail` is the award, city or length. */
export type Course = { title: string; detail?: string; level: Level };

export type Photo = {
  src: string;
  alt: string;
  /** Where a photo without a credit comes from: BEA's own material, or Unsplash (no credit needed). */
  source?: "BEA" | "Unsplash";
  /** Photographer, licence and file page. Creative Commons photos must show this. */
  credit?: { by: string; licence: string; url: string };
};

export type UniversityDetails = {
  city?: string;
  website?: string;
  /** The official page the course list was copied from. */
  courseList?: string;
  about: string;
  photo: Photo;
  /** Short facts, with the official page each comes from where there is one. Leave out what isn't confirmed. */
  facts: { label: string; value: string; url?: string }[];
  /** The course list has some of the degrees, not all of them. */
  partial?: boolean;
  /** Fees and programmes come from BEA's 2026-2027 fee guide. */
  fromGuide?: boolean;
  /** The intake BEA reports as open now. Shows a small tag on the card. */
  openFor?: string;
};
