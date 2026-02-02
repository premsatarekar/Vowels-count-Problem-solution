console.log(countVowels('hello'));

function countVowels(str) {
  let vowels = ['a', 'e', 'i', 'o', 'u'];
  let count = 0;
  let foundVowels = [];

  for (const char of str) {
    if (vowels.includes(char)) {
      count++;
      foundVowels.push(char);
    }
  }
  return { count, vowels: foundVowels };
}
