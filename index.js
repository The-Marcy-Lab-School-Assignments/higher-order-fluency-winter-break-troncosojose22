// Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)
const pluralize = arr => {
  return arr.map((animal) => animal + 's');
}

const uppercase = arr => {
  return arr.map((animal) => `${animal[0].toUpperCase()}${animal.slice(1)}`)
};

const longWords = arr => {
  return arr.filter((animal) => animal.length > 3);
}

const oddLength = arr => {
  return arr.filter((animal) => animal.length % 2 !== 0);
}

const longToShort = arr => {
  return arr.toSorted((first, second) => second.length - first.length)
}

const noVowel = arr => {
  const vowels = /[aeiouAEIOU]/;

  return arr.map((animal) => {
    let newStr = '';

    for (let i = 0; i < animal.length; i++) {
      if (vowels.test(animal[i])) {
        newStr += 'x';
        continue;
      }

      newStr += animal[i];
    }

    return newStr;
  })
}

const allFour = arr => {
  return arr.every((animal) => animal.length === 4);
}
// Questions 8-9 (using numbers array)
const sum = arr => {
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

const evenNumbers = arr => {
  return arr.filter((number) => number % 2 === 0);
}
// Questions 10-15 (using alumni array)
const oddJob = arr => {
  return arr.filter((alum) => alum.job.length % 2 !== 0);
}

const updateLanguage = arr => {
  return arr.map((alum) => {
    const deepCopy = structuredClone(alum);
    if (alum.language === 'JavaScript') {
      deepCopy.language = 'ES6'
    }

    return deepCopy;
  })
}

const orderedAlumni = arr => {
  return arr.toSorted((alum1, alum2) => alum2.age - alum1.age)
}

const averageAge = arr => {
  const ages = arr.reduce((accumulator, initialValue) => accumulator + initialValue.age, 0);

  return Math.round(ages / arr.length);
}

const ninetiesBabies = arr => {
  return arr.filter((alum) => alum.age > 25);
}

const allUseJavaScript = arr => {
  return arr.every((alum) => alum.language === 'JavaScript');
}

// Test the functions
console.log('=== Testing with animals array (Questions 1-7) ===');
console.log('1. pluralize:', pluralize(animals));
console.log('2. uppercase:', uppercase(animals));
console.log('3. longWords:', longWords(animals));
console.log('4. oddLength:', oddLength(animals));
console.log('5. longToShort:', longToShort(animals));
console.log('6. noVowel:', noVowel(animals));
console.log('7. allFour:', allFour(animals));

console.log('\n=== Testing with numbers array (Questions 8-9) ===');
console.log('8. sum:', sum(numbers));
console.log('9. evenNumbers:', evenNumbers(numbers));

console.log('\n=== Testing with alumni array (Questions 10-15) ===');
console.log('10. oddJob:', oddJob(alumni));
console.log('11. updateLanguage:', updateLanguage(alumni));
console.log('12. orderedAlumni:', orderedAlumni(alumni));
console.log('13. averageAge:', averageAge(alumni));
console.log('14. ninetiesBabies:', ninetiesBabies(alumni));
console.log('15. allUseJavaScript:', allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
