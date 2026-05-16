export interface DetectionResult {
  count: number;
  matches: Match[];
}

export interface Match {
  word: string;
  index: number;
  intensity: Intensity;
  group: string;
}

export type Intensity = "subtle" | "moderate" | "effusive";

interface PhraseDef {
  phrase: string;
  intensity: Intensity;
  group: string;
}

const PHRASES: PhraseDef[] = [
  // === RIGHT family ===
  { phrase: "you are right", intensity: "moderate", group: "right" },
  { phrase: "you're right", intensity: "moderate", group: "right" },
  { phrase: "you are absolutely right", intensity: "effusive", group: "right" },
  { phrase: "you're absolutely right", intensity: "effusive", group: "right" },
  { phrase: "you are totally right", intensity: "effusive", group: "right" },
  { phrase: "you're totally right", intensity: "effusive", group: "right" },
  { phrase: "you are completely right", intensity: "effusive", group: "right" },
  { phrase: "you're completely right", intensity: "effusive", group: "right" },
  { phrase: "you are exactly right", intensity: "effusive", group: "right" },
  { phrase: "you're exactly right", intensity: "effusive", group: "right" },
  { phrase: "you are correct", intensity: "moderate", group: "right" },
  { phrase: "you're correct", intensity: "moderate", group: "right" },
  { phrase: "you are absolutely correct", intensity: "effusive", group: "right" },
  { phrase: "you're absolutely correct", intensity: "effusive", group: "right" },
  { phrase: "you are totally correct", intensity: "effusive", group: "right" },
  { phrase: "you're totally correct", intensity: "effusive", group: "right" },
  { phrase: "you are completely correct", intensity: "effusive", group: "right" },
  { phrase: "you're completely correct", intensity: "effusive", group: "right" },
  { phrase: "that is correct", intensity: "subtle", group: "right" },
  { phrase: "that's correct", intensity: "subtle", group: "right" },
  { phrase: "that's right", intensity: "subtle", group: "right" },
  { phrase: "that is right", intensity: "subtle", group: "right" },
  { phrase: "you're not wrong", intensity: "subtle", group: "right" },
  { phrase: "you are not wrong", intensity: "subtle", group: "right" },
  { phrase: "you're spot on", intensity: "effusive", group: "right" },
  { phrase: "you are spot on", intensity: "effusive", group: "right" },
  { phrase: "you're 100% right", intensity: "effusive", group: "right" },
  { phrase: "you are 100% right", intensity: "effusive", group: "right" },
  { phrase: "you're 100% correct", intensity: "effusive", group: "right" },

  // === AGREE family ===
  { phrase: "i agree", intensity: "moderate", group: "agree" },
  { phrase: "i completely agree", intensity: "effusive", group: "agree" },
  { phrase: "i totally agree", intensity: "effusive", group: "agree" },
  { phrase: "i absolutely agree", intensity: "effusive", group: "agree" },
  { phrase: "i fully agree", intensity: "effusive", group: "agree" },
  { phrase: "i wholeheartedly agree", intensity: "effusive", group: "agree" },
  { phrase: "i agree with you", intensity: "moderate", group: "agree" },
  { phrase: "i couldn't agree more", intensity: "effusive", group: "agree" },
  { phrase: "i cannot agree more", intensity: "effusive", group: "agree" },
  { phrase: "i can't agree more", intensity: "effusive", group: "agree" },

  // === POINT family ===
  { phrase: "good point", intensity: "moderate", group: "point" },
  { phrase: "great point", intensity: "effusive", group: "point" },
  { phrase: "excellent point", intensity: "effusive", group: "point" },
  { phrase: "valid point", intensity: "subtle", group: "point" },
  { phrase: "fair point", intensity: "subtle", group: "point" },
  { phrase: "you make a good point", intensity: "moderate", group: "point" },
  { phrase: "you make a great point", intensity: "effusive", group: "point" },
  { phrase: "you raise a good point", intensity: "moderate", group: "point" },
  { phrase: "you raise a valid point", intensity: "moderate", group: "point" },
  { phrase: "that's a good point", intensity: "moderate", group: "point" },
  { phrase: "that's a great point", intensity: "effusive", group: "point" },
  { phrase: "that is a good point", intensity: "moderate", group: "point" },
  { phrase: "that is a great point", intensity: "effusive", group: "point" },

  // === EXACTLY family ===
  { phrase: "exactly", intensity: "moderate", group: "exactly" },
  { phrase: "precisely", intensity: "moderate", group: "exactly" },
  { phrase: "my thoughts exactly", intensity: "effusive", group: "exactly" },
  { phrase: "that's exactly it", intensity: "moderate", group: "exactly" },
  { phrase: "that's exactly right", intensity: "moderate", group: "exactly" },
  { phrase: "that is exactly right", intensity: "moderate", group: "exactly" },
  { phrase: "that's exactly correct", intensity: "moderate", group: "exactly" },

  // === WELL SAID family ===
  { phrase: "well said", intensity: "moderate", group: "well_said" },
  { phrase: "well put", intensity: "moderate", group: "well_said" },
  { phrase: "beautifully put", intensity: "effusive", group: "well_said" },
  { phrase: "perfectly put", intensity: "effusive", group: "well_said" },

  // === OBSERVATION family ===
  { phrase: "great observation", intensity: "effusive", group: "observation" },
  { phrase: "good observation", intensity: "moderate", group: "observation" },
  { phrase: "keen observation", intensity: "effusive", group: "observation" },
  { phrase: "astute observation", intensity: "effusive", group: "observation" },
  { phrase: "sharp observation", intensity: "effusive", group: "observation" },
  { phrase: "insightful observation", intensity: "effusive", group: "observation" },

  // === GOT IT family ===
  { phrase: "you got it", intensity: "subtle", group: "got_it" },
  { phrase: "you've got it", intensity: "subtle", group: "got_it" },
  { phrase: "you nailed it", intensity: "effusive", group: "got_it" },
  { phrase: "nailed it", intensity: "effusive", group: "got_it" },
  { phrase: "you hit the nail on the head", intensity: "effusive", group: "got_it" },
  { phrase: "hit the nail on the head", intensity: "effusive", group: "got_it" },
  { phrase: "you've nailed it", intensity: "effusive", group: "got_it" },

  // === MAKES SENSE family ===
  { phrase: "makes sense", intensity: "subtle", group: "makes_sense" },
  { phrase: "makes total sense", intensity: "moderate", group: "makes_sense" },
  { phrase: "makes perfect sense", intensity: "effusive", group: "makes_sense" },
  { phrase: "makes complete sense", intensity: "effusive", group: "makes_sense" },
  { phrase: "that makes sense", intensity: "subtle", group: "makes_sense" },
];

function collapseRepeats(text: string): string {
  return text.replace(/(.)\1+/g, "$1");
}

function buildPattern(phrases: PhraseDef[]): RegExp {
  const sorted = [...phrases].sort((a, b) => b.phrase.length - a.phrase.length);
  const pattern = sorted.map((p) => p.phrase).join("|");
  return new RegExp(`\\b(${pattern})\\b`, "gi");
}

const DEFAULT_PATTERN = buildPattern(PHRASES);
const PHRASE_MAP = new Map(PHRASES.map((p) => [p.phrase.toLowerCase(), p]));

export function detect(text: string): DetectionResult {
  const matches: Match[] = [];
  const seen = new Set<number>();

  const lower = text.toLowerCase();
  runPattern(lower, matches, seen);

  const collapsed = collapseRepeats(lower);
  if (collapsed !== lower) {
    runPattern(collapsed, matches, seen);
  }

  return { count: matches.length, matches };
}

function runPattern(
  searchText: string,
  matches: Match[],
  seen: Set<number>,
): void {
  DEFAULT_PATTERN.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = DEFAULT_PATTERN.exec(searchText)) !== null) {
    if (seen.has(match.index)) { continue; }

    const phrase = match[0].toLowerCase();
    const entry = PHRASE_MAP.get(phrase);
    if (!entry) { continue; }

    seen.add(match.index);
    matches.push({
      word: phrase,
      index: match.index,
      intensity: entry.intensity,
      group: entry.group,
    });
  }
}

export function createDetector(
  extraPhrases?: PhraseDef[],
): (text: string) => DetectionResult {
  const allPhrases = extraPhrases ? [...PHRASES, ...extraPhrases] : PHRASES;
  const pattern = buildPattern(allPhrases);
  const phraseMap = new Map(allPhrases.map((p) => [p.phrase.toLowerCase(), p]));

  return (text: string): DetectionResult => {
    const matches: Match[] = [];
    const seen = new Set<number>();

    const lower = text.toLowerCase();
    pattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(lower)) !== null) {
      if (seen.has(match.index)) { continue; }
      const phrase = match[0].toLowerCase();
      const entry = phraseMap.get(phrase);
      if (!entry) { continue; }
      seen.add(match.index);
      matches.push({ word: phrase, index: match.index, intensity: entry.intensity, group: entry.group });
    }

    const collapsed = collapseRepeats(lower);
    if (collapsed !== lower) {
      pattern.lastIndex = 0;
      while ((match = pattern.exec(collapsed)) !== null) {
        if (seen.has(match.index)) { continue; }
        const phrase = match[0].toLowerCase();
        const entry = phraseMap.get(phrase);
        if (!entry) { continue; }
        seen.add(match.index);
        matches.push({ word: phrase, index: match.index, intensity: entry.intensity, group: entry.group });
      }
    }

    return { count: matches.length, matches };
  };
}

export type { PhraseDef as PhraseEntry };
