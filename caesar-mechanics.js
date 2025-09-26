const friend = "BRUTUS";const shiftValue = 3;
// Store the Latin alphabet in a variable with all letters in lowercase.
const alphabet = "abcdefghijklmnopqrstuvwxyz";
// Find the index of the first letter of Caesar's friend.
const firstLetter = friend[0].toLowerCase();
const firstLetterIndex = alphabet.indexOf(firstLetter);
// Question 1: Oh, I know B is the 2nd letter of the alphabet. Then, why the result is 1 instead of 2? Because programming languages are zero-based indexing.
// Use the Caesar Cipher technique to shift the first letter by the given shift value.
const shiftedIndexNoWrap = firstLetterIndex + shiftValue;
// If we continue shifting letters and go beyond the last letter, "z", which operator could help us to wrap around and continue from the beginning of the alphabet?// Answer: The Modulus operator (%).
// Determine the length of the alphabet.
const alphabetLength = alphabet.length;
// Use the Caesar Cipher technique to shift the first letter of Caesar's friend, ensuring the shift wraps around the alphabet if it exceeds.
const finalShiftedIndex = (firstLetterIndex + shiftValue) % alphabetLength;
const finalEncryptedLetter = alphabet[finalShiftedIndex];

// Extract the first 3 characters from the encrypted message ("EUXWXV").
const fullEncryptedMessage = "EUXWXV";
const teaserMessage = fullEncryptedMessage.slice(0, 3);

// Final Console Output (Optional, but good for testing)
console.log(`Original Letter Index: ${firstLetterIndex}`);
console.log(`Shifted Index (No Wrap): ${shiftedIndexNoWrap}`);
console.log(`Shifted Index (With Wrap): ${finalShiftedIndex}`);
console.log(`Final Encrypted Letter: ${finalEncryptedLetter}`);
console.log(`Teaser Message: ${teaserMessage}`);
