export const DEFAULT_LETTER_MESSAGE = "把名字写成一封循环的回信";
export const MAX_LETTER_MESSAGE_LENGTH = 28;

export function clampLetterMessage(message: string) {
  return Array.from(message.replace(/\s+/g, " ")).slice(0, MAX_LETTER_MESSAGE_LENGTH).join("");
}

export function encodeLetterMessage(message: string) {
  return Array.from(message).map((char) => {
    const codePoint = char.codePointAt(0) ?? 0;
    const minLength = codePoint > 255 ? 16 : 8;

    return codePoint.toString(2).padStart(minLength, "0");
  });
}
