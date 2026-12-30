export type Level = "bachelor" | "master" | "diploma" | "doctorate";

/** `title` is what the student picks; `detail` is the award, city or length. */
export type Course = { title: string; detail?: string; level: Level };

export type Photo = {
  src: string;
  alt: string;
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
  /** Short facts, each with the official page it comes from. Leave out what isn't confirmed. */
  facts: { label: string; value: string; url: string }[];
};
