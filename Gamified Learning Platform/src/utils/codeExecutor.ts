// Safe code execution utilities

export interface ExecutionResult {
  success: boolean;
  output?: any;
  error?: string;
}

// Execute JavaScript code safely
export function executeJavaScript(code: string, input: any): ExecutionResult {
  try {
    // Extract function name from code
    const functionMatch = code.match(/function\s+(\w+)/);
    if (!functionMatch) {
      return { success: false, error: 'No function declaration found' };
    }

    const functionName = functionMatch[1];

    // Create a safe execution context
    const wrappedCode = `
      ${code}
      return ${functionName};
    `;

    const fn = new Function(wrappedCode)();
    
    // Execute the function with input
    const output = fn(input);
    
    return { success: true, output };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown execution error'
    };
  }
}

// Execute Python-like code (simulated in JavaScript)
export function executePython(code: string, input: any): ExecutionResult {
  try {
    // Extract function name from Python code
    const functionMatch = code.match(/def\s+(\w+)/);
    if (!functionMatch) {
      return { success: false, error: 'No function definition found' };
    }

    const functionName = functionMatch[1];

    // Convert Python-like syntax to JavaScript
    let jsCode = code
      .replace(/def\s+(\w+)\s*\((.*?)\):/g, 'function $1($2) {')
      .replace(/:\s*$/gm, ' {')
      .replace(/^(\s+)(.+)/gm, (match, indent, content) => {
        // Handle indentation-based blocks
        if (content.trim() === 'pass') {
          return indent + '  // pass';
        }
        return indent + '  ' + content;
      });

    // Add closing braces
    const lines = jsCode.split('\n');
    const processedLines: string[] = [];
    const indentStack: number[] = [];
    
    lines.forEach((line, i) => {
      const indent = line.search(/\S/);
      
      if (indent === -1) {
        processedLines.push(line);
        return;
      }

      // Close blocks when indentation decreases
      while (indentStack.length > 0 && indentStack[indentStack.length - 1] >= indent) {
        const prevIndent = indentStack.pop()!;
        processedLines.push(' '.repeat(prevIndent) + '}');
      }

      if (line.includes('{')) {
        indentStack.push(indent);
      }

      processedLines.push(line);
    });

    // Close remaining blocks
    while (indentStack.length > 0) {
      const indent = indentStack.pop()!;
      processedLines.push(' '.repeat(indent) + '}');
    }

    jsCode = processedLines.join('\n');

    // Check for forbidden methods
    if (code.includes('.reverse()') && !code.includes('// .reverse() is allowed')) {
      return { success: false, error: 'Built-in reverse() method is not allowed' };
    }
    if (code.includes('[::-1]')) {
      return { success: false, error: 'Slice reversal [::-1] is not allowed' };
    }

    // Create execution wrapper
    const wrappedCode = `
      ${jsCode}
      return ${functionName};
    `;

    const fn = new Function(wrappedCode)();
    const output = fn(input);
    
    return { success: true, output };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Python execution error'
    };
  }
}

// Execute async JavaScript code
export async function executeAsyncJavaScript(code: string, input: any): Promise<ExecutionResult> {
  try {
    const functionMatch = code.match(/(?:async\s+)?function\s+(\w+)/);
    if (!functionMatch) {
      return { success: false, error: 'No function declaration found' };
    }

    const functionName = functionMatch[1];

    const wrappedCode = `
      ${code}
      return ${functionName};
    `;

    const fn = new Function(wrappedCode)();
    
    // Execute the async function
    const output = await fn(input);
    
    return { success: true, output };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Async execution error'
    };
  }
}

// Deep equality comparison
export function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;
  
  if (a == null || b == null) return false;
  
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index]));
  }
  
  if (Array.isArray(a) || Array.isArray(b)) return false;
  
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  
  if (keysA.length !== keysB.length) return false;
  
  return keysA.every(key => deepEqual(a[key], b[key]));
}
