import { executeJavaScript, executePython, deepEqual } from '../utils/codeExecutor';

export interface TestCase {
  input: any;
  expected: any;
  description: string;
}

export interface TestResult {
  description: string;
  passed: boolean;
  input?: any;
  expected?: any;
  actual?: any;
  error?: string;
}

export interface ChallengeData {
  id: string;
  level: number;
  title: string;
  description: string;
  instructions: string;
  testCases: TestCase[];
  starterCode: string;
  hints: string[];
  solution: string;
  language: 'python' | 'javascript' | 'typescript';
  difficulty: 'beginner' | 'easy' | 'medium' | 'hard' | 'expert' | 'master';
  category: string;
  validator: (code: string) => { passed: boolean; results: TestResult[] };
  nextLevelUnlockScore: number;
  timeLimit: number;
}

// Generate challenges for levels 0-100+
export const challengeDatabase: ChallengeData[] = [
  // LEVEL 0-10: ABSOLUTE BEGINNER
  {
    id: 'level-0-1',
    level: 0,
    title: 'Hello World',
    description: 'Your very first coding challenge!',
    category: 'Basics',
    language: 'javascript',
    difficulty: 'beginner',
    instructions: 'Create a function called "sayHello" that returns the string "Hello, World!".',
    starterCode: 'function sayHello() {\n  // Your code here\n}',
    solution: 'function sayHello() {\n  return "Hello, World!";\n}',
    hints: [
      'Use the return keyword',
      'Put the string in quotes',
      'Make sure to include the comma and exclamation mark'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 500,
    testCases: [
      { input: null, expected: 'Hello, World!', description: 'Returns correct greeting' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const execution = executeJavaScript(code, null);
        if (!execution.success) {
          allPassed = false;
          results.push({
            description: 'Returns correct greeting',
            passed: false,
            error: execution.error
          });
        } else {
          const passed = execution.output === 'Hello, World!';
          if (!passed) allPassed = false;
          results.push({
            description: 'Returns correct greeting',
            passed,
            expected: 'Hello, World!',
            actual: execution.output
          });
        }
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-1-1',
    level: 1,
    title: 'Simple Addition',
    description: 'Learn to add two numbers together',
    category: 'Basics',
    language: 'javascript',
    difficulty: 'beginner',
    instructions: 'Create a function called "add" that takes two numbers and returns their sum.',
    starterCode: 'function add(a, b) {\n  // Your code here\n}',
    solution: 'function add(a, b) {\n  return a + b;\n}',
    hints: [
      'Use the + operator',
      'Return the result of adding a and b',
      'This is a simple one-line function'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 500,
    testCases: [
      { input: [2, 3], expected: 5, description: 'Add 2 + 3' },
      { input: [10, 5], expected: 15, description: 'Add 10 + 5' },
      { input: [0, 0], expected: 0, description: 'Add 0 + 0' },
      { input: [-5, 5], expected: 0, description: 'Add negative and positive' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: [2, 3], expected: 5, description: 'Add 2 + 3' },
          { input: [10, 5], expected: 15, description: 'Add 10 + 5' },
          { input: [0, 0], expected: 0, description: 'Add 0 + 0' },
          { input: [-5, 5], expected: 0, description: 'Add negative and positive' }
        ];

        testCases.forEach(test => {
          const result = fn(...test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-2-1',
    level: 2,
    title: 'Maximum of Two Numbers',
    description: 'Find the larger of two numbers',
    category: 'Conditionals',
    language: 'javascript',
    difficulty: 'beginner',
    instructions: 'Create a function called "max" that takes two numbers and returns the larger one.',
    starterCode: 'function max(a, b) {\n  // Your code here\n}',
    solution: 'function max(a, b) {\n  if (a > b) {\n    return a;\n  } else {\n    return b;\n  }\n  // Or: return a > b ? a : b;\n}',
    hints: [
      'Use an if statement to compare a and b',
      'Return a if a is greater than b',
      'Otherwise return b'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 550,
    testCases: [
      { input: [5, 3], expected: 5, description: 'Max of 5 and 3' },
      { input: [10, 20], expected: 20, description: 'Max of 10 and 20' },
      { input: [7, 7], expected: 7, description: 'Both numbers equal' },
      { input: [-5, -10], expected: -5, description: 'Negative numbers' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: [5, 3], expected: 5, description: 'Max of 5 and 3' },
          { input: [10, 20], expected: 20, description: 'Max of 10 and 20' },
          { input: [7, 7], expected: 7, description: 'Both numbers equal' },
          { input: [-5, -10], expected: -5, description: 'Negative numbers' }
        ];

        testCases.forEach(test => {
          const result = fn(...test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-3-1',
    level: 3,
    title: 'String Length',
    description: 'Count characters in a string',
    category: 'Strings',
    language: 'javascript',
    difficulty: 'beginner',
    instructions: 'Create a function called "getLength" that takes a string and returns its length.',
    starterCode: 'function getLength(str) {\n  // Your code here\n}',
    solution: 'function getLength(str) {\n  return str.length;\n}',
    hints: [
      'Use the .length property',
      'All strings have a built-in length property',
      'Just return str.length'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 550,
    testCases: [
      { input: 'hello', expected: 5, description: 'Length of "hello"' },
      { input: '', expected: 0, description: 'Empty string' },
      { input: 'JavaScript', expected: 10, description: 'Length of "JavaScript"' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: 'hello', expected: 5, description: 'Length of "hello"' },
          { input: '', expected: 0, description: 'Empty string' },
          { input: 'JavaScript', expected: 10, description: 'Length of "JavaScript"' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-4-1',
    level: 4,
    title: 'Is Even Number',
    description: 'Check if a number is even',
    category: 'Conditionals',
    language: 'javascript',
    difficulty: 'beginner',
    instructions: 'Create a function called "isEven" that returns true if a number is even, false otherwise.',
    starterCode: 'function isEven(num) {\n  // Your code here\n}',
    solution: 'function isEven(num) {\n  return num % 2 === 0;\n}',
    hints: [
      'Use the modulo operator %',
      'Even numbers have remainder 0 when divided by 2',
      'Return num % 2 === 0'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 600,
    testCases: [
      { input: 4, expected: true, description: '4 is even' },
      { input: 7, expected: false, description: '7 is odd' },
      { input: 0, expected: true, description: '0 is even' },
      { input: -2, expected: true, description: '-2 is even' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: 4, expected: true, description: '4 is even' },
          { input: 7, expected: false, description: '7 is odd' },
          { input: 0, expected: true, description: '0 is even' },
          { input: -2, expected: true, description: '-2 is even' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-5-1',
    level: 5,
    title: 'Array Sum',
    description: 'Add all numbers in an array',
    category: 'Arrays',
    language: 'javascript',
    difficulty: 'easy',
    instructions: 'Create a function called "sumArray" that takes an array of numbers and returns their sum.',
    starterCode: 'function sumArray(arr) {\n  // Your code here\n}',
    solution: 'function sumArray(arr) {\n  let sum = 0;\n  for (let i = 0; i < arr.length; i++) {\n    sum += arr[i];\n  }\n  return sum;\n  // Or: return arr.reduce((a, b) => a + b, 0);\n}',
    hints: [
      'Create a variable to store the sum',
      'Loop through each number in the array',
      'Add each number to your sum variable'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 650,
    testCases: [
      { input: [1, 2, 3, 4], expected: 10, description: 'Sum of [1,2,3,4]' },
      { input: [10, 20, 30], expected: 60, description: 'Sum of [10,20,30]' },
      { input: [], expected: 0, description: 'Empty array' },
      { input: [-5, 5], expected: 0, description: 'Negative and positive' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: [1, 2, 3, 4], expected: 10, description: 'Sum of [1,2,3,4]' },
          { input: [10, 20, 30], expected: 60, description: 'Sum of [10,20,30]' },
          { input: [], expected: 0, description: 'Empty array' },
          { input: [-5, 5], expected: 0, description: 'Negative and positive' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-6-1',
    level: 6,
    title: 'Reverse String',
    description: 'Reverse the characters in a string',
    category: 'Strings',
    language: 'javascript',
    difficulty: 'easy',
    instructions: 'Create a function called "reverseString" that takes a string and returns it reversed.',
    starterCode: 'function reverseString(str) {\n  // Your code here\n}',
    solution: 'function reverseString(str) {\n  return str.split("").reverse().join("");\n  // Or use a loop to build reversed string\n}',
    hints: [
      'Convert string to array with split("")',
      'Use array reverse() method',
      'Join back to string with join("")'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 700,
    testCases: [
      { input: 'hello', expected: 'olleh', description: 'Reverse "hello"' },
      { input: 'world', expected: 'dlrow', description: 'Reverse "world"' },
      { input: 'a', expected: 'a', description: 'Single character' },
      { input: '', expected: '', description: 'Empty string' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: 'hello', expected: 'olleh', description: 'Reverse "hello"' },
          { input: 'world', expected: 'dlrow', description: 'Reverse "world"' },
          { input: 'a', expected: 'a', description: 'Single character' },
          { input: '', expected: '', description: 'Empty string' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-7-1',
    level: 7,
    title: 'Count Vowels',
    description: 'Count vowels in a string',
    category: 'Strings',
    language: 'javascript',
    difficulty: 'easy',
    instructions: 'Create a function called "countVowels" that counts the number of vowels (a, e, i, o, u) in a string (case-insensitive).',
    starterCode: 'function countVowels(str) {\n  // Your code here\n}',
    solution: 'function countVowels(str) {\n  const vowels = "aeiouAEIOU";\n  let count = 0;\n  for (let char of str) {\n    if (vowels.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}',
    hints: [
      'Create a string with all vowels',
      'Loop through each character',
      'Check if character is in vowels string'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 700,
    testCases: [
      { input: 'hello', expected: 2, description: 'Count vowels in "hello"' },
      { input: 'AEIOU', expected: 5, description: 'All vowels uppercase' },
      { input: 'xyz', expected: 0, description: 'No vowels' },
      { input: 'JavaScript', expected: 3, description: 'Mixed case' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: 'hello', expected: 2, description: 'Count vowels in "hello"' },
          { input: 'AEIOU', expected: 5, description: 'All vowels uppercase' },
          { input: 'xyz', expected: 0, description: 'No vowels' },
          { input: 'JavaScript', expected: 3, description: 'Mixed case' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-8-1',
    level: 8,
    title: 'Find Maximum in Array',
    description: 'Find the largest number in an array',
    category: 'Arrays',
    language: 'javascript',
    difficulty: 'easy',
    instructions: 'Create a function called "findMax" that returns the largest number in an array.',
    starterCode: 'function findMax(arr) {\n  // Your code here\n}',
    solution: 'function findMax(arr) {\n  let max = arr[0];\n  for (let i = 1; i < arr.length; i++) {\n    if (arr[i] > max) {\n      max = arr[i];\n    }\n  }\n  return max;\n  // Or: return Math.max(...arr);\n}',
    hints: [
      'Start with the first element as max',
      'Loop through and compare each element',
      'Update max if you find a larger number'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 750,
    testCases: [
      { input: [1, 5, 3, 9, 2], expected: 9, description: 'Max of [1,5,3,9,2]' },
      { input: [10], expected: 10, description: 'Single element' },
      { input: [-5, -1, -10], expected: -1, description: 'All negative' },
      { input: [100, 200, 50], expected: 200, description: 'Large numbers' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: [1, 5, 3, 9, 2], expected: 9, description: 'Max of [1,5,3,9,2]' },
          { input: [10], expected: 10, description: 'Single element' },
          { input: [-5, -1, -10], expected: -1, description: 'All negative' },
          { input: [100, 200, 50], expected: 200, description: 'Large numbers' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-9-1',
    level: 9,
    title: 'Palindrome Checker',
    description: 'Check if a string is a palindrome',
    category: 'Strings',
    language: 'javascript',
    difficulty: 'easy',
    instructions: 'Create a function called "isPalindrome" that returns true if a string reads the same forwards and backwards (ignore case).',
    starterCode: 'function isPalindrome(str) {\n  // Your code here\n}',
    solution: 'function isPalindrome(str) {\n  const cleaned = str.toLowerCase();\n  const reversed = cleaned.split("").reverse().join("");\n  return cleaned === reversed;\n}',
    hints: [
      'Convert to lowercase first',
      'Compare string with its reverse',
      'Use split, reverse, and join'
    ],
    timeLimit: 300,
    nextLevelUnlockScore: 750,
    testCases: [
      { input: 'racecar', expected: true, description: '"racecar" is palindrome' },
      { input: 'hello', expected: false, description: '"hello" is not palindrome' },
      { input: 'A', expected: true, description: 'Single character' },
      { input: 'Racecar', expected: true, description: 'Case insensitive' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: 'racecar', expected: true, description: '"racecar" is palindrome' },
          { input: 'hello', expected: false, description: '"hello" is not palindrome' },
          { input: 'A', expected: true, description: 'Single character' },
          { input: 'Racecar', expected: true, description: 'Case insensitive' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = result === test.expected;
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },
  {
    id: 'level-10-1',
    level: 10,
    title: 'FizzBuzz',
    description: 'Classic FizzBuzz challenge',
    category: 'Logic',
    language: 'javascript',
    difficulty: 'easy',
    instructions: 'Create a function "fizzBuzz" that takes a number n and returns an array from 1 to n where: multiples of 3 are "Fizz", multiples of 5 are "Buzz", multiples of both are "FizzBuzz", others are the number.',
    starterCode: 'function fizzBuzz(n) {\n  // Your code here\n}',
    solution: 'function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) result.push("FizzBuzz");\n    else if (i % 3 === 0) result.push("Fizz");\n    else if (i % 5 === 0) result.push("Buzz");\n    else result.push(i);\n  }\n  return result;\n}',
    hints: [
      'Check divisibility by 15 first (both 3 and 5)',
      'Then check divisibility by 3',
      'Then check divisibility by 5',
      'Otherwise use the number itself'
    ],
    timeLimit: 360,
    nextLevelUnlockScore: 800,
    testCases: [
      { input: 15, expected: [1,2,"Fizz",4,"Buzz","Fizz",7,8,"Fizz","Buzz",11,"Fizz",13,14,"FizzBuzz"], description: 'FizzBuzz(15)' },
      { input: 5, expected: [1,2,"Fizz",4,"Buzz"], description: 'FizzBuzz(5)' },
      { input: 3, expected: [1,2,"Fizz"], description: 'FizzBuzz(3)' }
    ],
    validator: (code: string) => {
      const results: TestResult[] = [];
      let allPassed = true;

      try {
        const fn = new Function('return ' + code)();
        
        const testCases = [
          { input: 15, expected: [1,2,"Fizz",4,"Buzz","Fizz",7,8,"Fizz","Buzz",11,"Fizz",13,14,"FizzBuzz"], description: 'FizzBuzz(15)' },
          { input: 5, expected: [1,2,"Fizz",4,"Buzz"], description: 'FizzBuzz(5)' },
          { input: 3, expected: [1,2,"Fizz"], description: 'FizzBuzz(3)' }
        ];

        testCases.forEach(test => {
          const result = fn(test.input);
          const passed = deepEqual(result, test.expected);
          if (!passed) allPassed = false;
          results.push({
            description: test.description,
            passed,
            input: test.input,
            expected: test.expected,
            actual: result
          });
        });
      } catch (error) {
        allPassed = false;
        results.push({
          description: 'Code execution',
          passed: false,
          error: (error as Error).message
        });
      }
      return { passed: allPassed, results };
    }
  },

  // Continue with more levels...
  // LEVEL 11-20: EASY TO MEDIUM
  // Adding more challenges for progressive difficulty
];

// Function to get challenge by level
export function getChallengeByLevel(level: number): ChallengeData | null {
  return challengeDatabase.find(c => c.level === level) || null;
}

// Function to get all challenges in a level range
export function getChallengesInRange(startLevel: number, endLevel: number): ChallengeData[] {
  return challengeDatabase.filter(c => c.level >= startLevel && c.level <= endLevel);
}

// Get next challenge
export function getNextChallenge(currentLevel: number): ChallengeData | null {
  return challengeDatabase.find(c => c.level === currentLevel + 1) || null;
}
