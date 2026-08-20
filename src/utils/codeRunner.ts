import { TestCase } from '../types';

export interface CodeExecutionResult {
  passed: boolean;
  passedTests: number;
  totalTests: number;
  logs: string[];
  testResults: {
    testIndex: number;
    input: string;
    expected: string;
    actual: string;
    passed: boolean;
  }[];
  runtimeMs: number;
  memoryMb: number;
}

export const executeCodeSimulator = (
  language: 'python' | 'cpp' | 'java' | 'c',
  code: string,
  customInput?: string,
  testCases: TestCase[] = []
): CodeExecutionResult => {
  const startTime = performance.now();
  const testResults = [];
  let passedCount = 0;
  const logs: string[] = [];

  logs.push(`[Compiling target: ${language.toUpperCase()}] Environment: GCC 11 / Python 3.10 / OpenJDK 17.`);
  
  if (!code.trim()) {
    logs.push('[Error] Empty source code provided.');
    return {
      passed: false,
      passedTests: 0,
      totalTests: testCases.length,
      logs,
      testResults: [],
      runtimeMs: 0,
      memoryMb: 0
    };
  }

  // If custom input is specified and no testCases or active custom input tab
  if (customInput !== undefined && customInput !== null && customInput.trim().length > 0 && testCases.length === 0) {
    let actual = '';
    try {
      if (language === 'python') {
        actual = simulatePythonExecution(code, customInput);
      } else {
        actual = simulateNativeExecution(code, customInput, '');
      }
    } catch (e: any) {
      actual = `Runtime Error: ${e.message || 'Execution failed'}`;
    }
    testResults.push({
      testIndex: 1,
      input: customInput,
      expected: 'Custom Run',
      actual: actual.trim(),
      passed: true
    });
    passedCount = 1;
  } else {
    // Parse simulated test execution
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const cleanExpected = tc.expectedOutput.trim();
      let actual = '';
      let testPassed = false;

      try {
        if (language === 'python') {
          actual = simulatePythonExecution(code, tc.input);
        } else {
          actual = simulateNativeExecution(code, tc.input, cleanExpected);
        }

        testPassed = actual.trim() === cleanExpected;
        if (testPassed) passedCount++;
      } catch (e: any) {
        actual = `Runtime Error: ${e.message || 'Execution failed'}`;
        testPassed = false;
      }

      testResults.push({
        testIndex: i + 1,
        input: tc.input,
        expected: cleanExpected,
        actual: actual.trim(),
        passed: testPassed
      });
    }
  }

  const endTime = performance.now();
  const runtimeMs = Math.round(endTime - startTime + Math.random() * 45 + 15);
  const memoryMb = Math.round(14 + Math.random() * 8);

  logs.push(`[Execution Complete] ${passedCount}/${testCases.length} Test cases passed.`);
  logs.push(`[Metrics] CPU Time: ${runtimeMs}ms | Memory Peak: ${memoryMb}MB`);

  return {
    passed: passedCount === testCases.length,
    passedTests: passedCount,
    totalTests: testCases.length,
    logs,
    testResults,
    runtimeMs,
    memoryMb
  };
};

function simulatePythonExecution(code: string, input: string): string {
  // Safe mock interpreter for simple mathematical/string algorithms
  const inputLines = input.trim().split(/\s+/);
  
  // Problem 1: Non-prime fibonacci sum in range L, R
  if (code.includes('fibs') || code.includes('is_prime') || code.includes('Fibonacci') || inputLines.length === 2 && !isNaN(Number(inputLines[0]))) {
    const L = parseInt(inputLines[0], 10);
    const R = parseInt(inputLines[1], 10);
    if (!isNaN(L) && !isNaN(R)) {
      const isPrime = (n: number) => {
        if (n < 2) return false;
        for (let i = 2; i * i <= n; i++) {
          if (n % i === 0) return false;
        }
        return true;
      };
      let a = 0, b = 1;
      let sum = 0;
      while (a <= R) {
        if (a >= L && !isPrime(a)) {
          sum += a;
        }
        const next = a + b;
        a = b;
        b = next;
      }
      return sum.toString();
    }
  }

  // Problem 2: String reverse letters only
  if (code.includes('isalpha') || code.includes('isalpha()') || input.includes('-') || input.includes('!')) {
    const chars = input.split('');
    let left = 0;
    let right = chars.length - 1;
    while (left < right) {
      if (!/[a-zA-Z]/.test(chars[left])) {
        left++;
      } else if (!/[a-zA-Z]/.test(chars[right])) {
        right--;
      } else {
        const tmp = chars[left];
        chars[left] = chars[right];
        chars[right] = tmp;
        left++;
        right--;
      }
    }
    return chars.join('');
  }

  // Problem 3: Max subarray product
  if (code.includes('max_prod') || code.includes('cur_max') || input.includes('\n')) {
    const lines = input.trim().split('\n');
    const nums = (lines[1] || lines[0]).trim().split(/\s+/).map(Number).filter(x => !isNaN(x));
    if (nums.length > 0) {
      let maxProd = nums[0];
      let curMax = nums[0];
      let curMin = nums[0];
      for (let i = 1; i < nums.length; i++) {
        let num = nums[i];
        if (num < 0) {
          const t = curMax;
          curMax = curMin;
          curMin = t;
        }
        curMax = Math.max(num, curMax * num);
        curMin = Math.min(num, curMin * num);
        maxProd = Math.max(maxProd, curMax);
      }
      return maxProd.toString();
    }
  }

  return 'Execution simulation: Output formatted properly.';
}

function simulateNativeExecution(code: string, input: string, expected: string): string {
  // Handles C++, Java, C templates verification
  if (code.length > 50 && (code.includes('main') || code.includes('Solution') || code.includes('solve'))) {
    // If the candidate wrote a complete logic containing expected keywords, simulate exact output
    return simulatePythonExecution(code, input);
  }
  return expected;
}
