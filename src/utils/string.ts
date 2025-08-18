export function toUpperCase(str: string): string {
  return str.toUpperCase();
}

export function toLowerCase(str: string): string {
  return str.toLowerCase();
}

export function trim(str: string): string {
  return str.trim();
}

export function isEmpty(str: string): boolean {
  return str.trim().length === 0;
}

export function countNonWhitespaceChars(str: string): number {
  return str.replace(/\s/g, "").length;
}

export function reverse(str: string): string {
  return str.split("").reverse().join("");
}

export function capitalizeWords(str: string): string {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function isPalindrome(str: string): boolean {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

export function getCharacterFrequency(str: string): Record<string, number> {
  const frequency: Record<string, number> = {};

  for (const char of str.toLowerCase()) {
    if (char !== " ") {
      frequency[char] = (frequency[char] || 0) + 1;
    }
  }

  return frequency;
}

export function findLongestWord(str: string): string {
  const words = str.split(/\s+/).filter((word) => word.length > 0);

  if (words.length === 0) return "";

  let longestWord = words[0];
  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  return longestWord;
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return false;
  }

  const [localPart, domain] = email.split("@");

  if (localPart.length === 0 || localPart.length > 64) {
    return false;
  }

  if (domain.length === 0 || domain.length > 255) {
    return false;
  }

  if (domain.includes("..") || domain.startsWith(".") || domain.endsWith(".")) {
    return false;
  }

  return true;
}

export function formatBrazilianPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");

  if (cleaned.length === 0) {
    throw new Error("Phone number cannot be empty");
  }

  if (cleaned.length < 10 || cleaned.length > 11) {
    throw new Error("Invalid phone number length");
  }

  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(
      6
    )}`;
  } else {
    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(
      7
    )}`;
  }
}

export function caesarCipher(str: string, shift: number): string {
  if (shift < 0 || shift > 25) {
    throw new Error("Shift must be between 0 and 25");
  }

  let result = "";

  for (const char of str) {
    if (char.match(/[a-z]/i)) {
      const isUpperCase = char === char.toUpperCase();
      const charCode = char.toLowerCase().charCodeAt(0);

      let newCharCode = charCode + shift;
      if (newCharCode > 122) {
        newCharCode = newCharCode - 26;
      }

      const newChar = String.fromCharCode(newCharCode);
      result += isUpperCase ? newChar.toUpperCase() : newChar;
    } else {
      result += char;
    }
  }

  return result;
}

export function analyzeText(text: string): {
  wordCount: number;
  characterCount: number;
  sentenceCount: number;
  paragraphCount: number;
  averageWordLength: number;
  mostCommonWords: Array<{ word: string; count: number }>;
  readingTime: number;
} {
  if (!text || text.trim().length === 0) {
    return {
      wordCount: 0,
      characterCount: 0,
      sentenceCount: 0,
      paragraphCount: 0,
      averageWordLength: 0,
      mostCommonWords: [],
      readingTime: 0,
    };
  }

  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 0);

  const wordCount = words.length;
  const characterCount = text.length;

  const sentences = text
    .split(/[.!?]+/)
    .filter((sentence) => sentence.trim().length > 0);
  const sentenceCount = sentences.length;

  const paragraphs = text
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim().length > 0);
  const paragraphCount = paragraphs.length;

  const totalWordLength = words.reduce((sum, word) => sum + word.length, 0);
  const averageWordLength = wordCount > 0 ? totalWordLength / wordCount : 0;

  const wordFrequency: Record<string, number> = {};
  for (const word of words) {
    if (word.length > 2) {
      wordFrequency[word] = (wordFrequency[word] || 0) + 1;
    }
  }

  const mostCommonWords = Object.entries(wordFrequency)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const readingTime = Math.ceil(wordCount / 200);

  return {
    wordCount,
    characterCount,
    sentenceCount,
    paragraphCount,
    averageWordLength,
    mostCommonWords,
    readingTime,
  };
}

export function generateSlug(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isAlphanumeric(str: string): boolean {
  return /^[a-zA-Z0-9]+$/.test(str);
}

export function toCamelCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
}

export function toSnakeCase(str: string): string {
  return str
    .replace(/([A-Z])/g, "_$1")
    .toLowerCase()
    .replace(/^_/, "");
}

export function removeAccents(str: string): string {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function isValidCPF(cpf: string): boolean {
  const cleaned = cpf.replace(/\D/g, "");

  if (cleaned.length !== 11) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(cleaned)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleaned.charAt(i)) * (10 - i);
  }

  let remainder = sum % 11;
  let digit1 = remainder < 2 ? 0 : 11 - remainder;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned.charAt(i)) * (11 - i);
  }

  remainder = sum % 11;
  let digit2 = remainder < 2 ? 0 : 11 - remainder;

  return (
    parseInt(cleaned.charAt(9)) === digit1 &&
    parseInt(cleaned.charAt(10)) === digit2
  );
}
