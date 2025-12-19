/**
 * Generate a valid dummy GST number
 * Format: 22AAAAA0000A1Z5
 */
export const generateDummyGST = (): string => {
  // 1️⃣ State code: 2 digits
  const stateCode = "22";

  // 2️⃣ PAN part: 5 letters + 4 digits + 1 letter
  const randomLetters = (len: number) =>
    Array.from({ length: len }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    ).join("");

  const randomDigits = (len: number) =>
    Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join("");

  const panPart = `${randomLetters(5)}${randomDigits(4)}${randomLetters(1)}`;

  // 3️⃣ Entity code: 1 digit
  const entityCode = Math.floor(Math.random() * 9) + 1;

  // 4️⃣ Default Z
  const defaultZ = "Z";

  // 5️⃣ Checksum: 1 alphanumeric character
  const checksumChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const checksum =
    checksumChars[Math.floor(Math.random() * checksumChars.length)];

  // Combine all parts
  return `${stateCode}${panPart}${entityCode}${defaultZ}${checksum}`;
};

/**
 * Generate a valid dummy PAN number
 * Format: AAAAA9999A
 */
export const generateDummyPAN = (): string => {
  // 1️⃣ Random 5 letters
  const randomLetters = (len: number) =>
    Array.from({ length: len }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26))
    ).join("");

  // 2️⃣ Random 4 digits
  const randomDigits = (len: number) =>
    Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join("");

  // 3️⃣ Last checksum letter
  const checksumLetter = String.fromCharCode(
    65 + Math.floor(Math.random() * 26)
  );

  return `${randomLetters(5)}${randomDigits(4)}${checksumLetter}`;
};
