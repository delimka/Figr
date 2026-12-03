// Many browsers (desktop Chrome among them) ship without hyphenation dictionaries, so long
// Estonian, Finnish and Russian words in large headings would otherwise break mid-letter or overflow
// on phones. We insert soft hyphens at syllable starts (a consonant followed by a vowel), which is the
// native rule in Finnish and Estonian and an acceptable one in Russian. The browser only uses a soft
// hyphen when the word does not fit, so wide screens are unaffected. Use for display text only, never
// for meta tags, form values or e-mail bodies.

const SOFT_HYPHEN = '\u00ad';
const vowels = new Set('aeiouyäöõüåéáóúíàèаеёиоуыэюяіє');
// These letters cannot start a new line.
const neverFirst = new Set('ьъй');
// A stop followed by r/l starts a syllable together ("kr" in kraana, "пр" in прием).
const stops = new Set('bdgkptfбвгдкптф');
const liquids = new Set('rlрл');
const minWordLength = 11;
const minFragment = 3;

function hyphenateWord(word: string) {
  if (word.length < minWordLength) return word;
  const lower = word.toLowerCase();
  let out = '';
  let start = 0;
  for (let i = minFragment; i <= word.length - minFragment; i++) {
    const char = lower[i];
    const next = lower[i + 1];
    if (vowels.has(char) || neverFirst.has(char) || next === undefined || !vowels.has(next)) continue;
    const at = liquids.has(char) && stops.has(lower[i - 1]) && i - 1 >= start + minFragment ? i - 1 : i;
    // Both fragments must contain a vowel, or the break would make an unreadable stub.
    if (![...lower.slice(start, at)].some((c) => vowels.has(c))) continue;
    out += word.slice(start, at) + SOFT_HYPHEN;
    start = at;
  }
  return out + word.slice(start);
}

export function hyphenate(text: string) {
  return text.replace(/\p{L}+/gu, hyphenateWord);
}
