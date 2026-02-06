# TypeScript + React Learning Notes

## Core Principle: Type What TypeScript Can't See

**If there's a CLEAR VALUE** → TypeScript infers ✅  
**If AMBIGUOUS or MISSING** → You must type ❌  
**Mental model:** TypeScript needs something concrete to work with

---

## 1. Always Type (Non-Negotiable)

### Function Parameters
```typescript
function greet(name: string, age: number) {}
const validate = (isValid: boolean) => {}
```
**Why:** TypeScript NEVER infers parameters

### React Component Props
```typescript
type Props = { name: string; age: number }
function Component({ name, age }: Props) {}
```
**Why:** Props come from parent, TypeScript can't see them

### Variables Without Initial Values
```typescript
let name: string;
let count: number;
```
**Why:** No value = TypeScript infers 'any' (useless)

### Empty Collections
```typescript
const users: User[] = [];
const data: UserData = {};
```
**Why:** Empty = TypeScript can't infer what goes inside

### Null/Undefined Initial Values
```typescript
const [user, setUser] = useState<User | null>(null);
const [data, setData] = useState<Data | undefined>();
```
**Why:** 'null' alone is too narrow, need union type

### Union/Complex Types
```typescript
let status: "loading" | "success" | "error";
const [value, setValue] = useState<string | number>();
```
**Why:** TypeScript can't guess all possible values

### Event Handlers
```typescript
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {}
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {}
```
**Why:** Event types are specific to React

---

## 2. Auto-Inferred (No Typing Needed)

### Variables With Clear Values
```typescript
const name = "John";  // string
let age = 25;  // number
const active = true;  // boolean
```

### useState With Non-Null Initial Values
```typescript
const [count, setCount] = useState(0);  // number
const [name, setName] = useState("John");  // string
const [user, setUser] = useState({ name: "John" });  // object
```

### Function Return Types (Usually)
```typescript
function add(a: number, b: number) { return a + b; }  // returns number
```
**Note:** Can explicitly type for clarity: `(): number`

### Array/Object Methods
```typescript
[1, 2, 3].map(n => n * 2)  // number[]
users.filter(u => u.age > 18)  // User[]
```

---

## 3. useState Patterns

### Simple Value (Auto-Inferred)
```typescript
const [disabled, setDisabled] = useState(false);  // TypeScript knows: boolean
```

### Null Initial Value (Must Type)
```typescript
// ❌ WRONG
const [user, setUser] = useState(null);  // Too narrow!

// ✅ CORRECT
const [user, setUser] = useState<User | null>(null);
```

### Complex Object (Can Infer if Given Value)
```typescript
const [user, setUser] = useState({ name: "", age: 0 });  // ✅ Inferred
const [user, setUser] = useState<User>({ name: "", age: 0 });  // ✅ Explicit
```

### Critical Rule
**Type the VALUE, NEVER the setter**
- `useState<T>` where T = type of the value you're storing
- React auto-creates setter type based on value type

---

## 4. Setter Typing Rules

### At useState Declaration
```typescript
// ❌ DON'T type the setter here
const [x, setX] = useState(false);  // React handles it
```

### In Props/Parameters (When Receiving Setter)
```typescript
// ✅ DO type when passing/receiving
type Props = { setDisabled: React.Dispatch<React.SetStateAction<boolean>> }
function validate(setX: React.Dispatch<React.SetStateAction<boolean>>) {}
```

### Mental Model
- **Creating state** → React knows setter type
- **Receiving setter** → You tell TypeScript what it is

---

## 5. Common Mistakes & Fixes

### Typing useState Wrong
```typescript
// ❌ WRONG
useState<DisabledState>()  // Don't type object containing value+setter

// ✅ CORRECT
useState<boolean>()  // Type the VALUE only
```

### Forgetting to Type Union
```typescript
// ❌ WRONG
useState(null)  // TypeScript thinks it's ALWAYS null

// ✅ CORRECT
useState<User | null>(null)  // Can be User OR null
```

### Not Typing Function Parameters
```typescript
// ❌ WRONG
function greet(name) {}  // TypeScript doesn't know type

// ✅ CORRECT
function greet(name: string) {}
```

### Empty Arrays/Objects
```typescript
// ❌ WRONG
const users = [];  // any[]

// ✅ CORRECT
const users: User[] = [];
```

---

## 6. Mental Shortcuts & Retention

### Tie to React Concepts
- **useState** = storing value in component memory
- **Type** = telling TypeScript what shape that memory holds
- **Setter** = function to update that memory

### Draw Type Flow Diagrams
- Parent → Child: Show prop types flowing down
- useState → Component: Show value + setter creation
- Function params → Return: Show type transformation

### Code Tiny Experiments
- Create mini-components testing each pattern
- Intentionally break types to see error messages
- Hover over variables in VSCode to see inferred types

### Associate Scenarios with Patterns
- "Passing state to child" → Type props with value + setter
- "Starting with null" → Union type (T | null)
- "Empty array" → Explicitly type array: T[]
- "Function callback" → Type parameters

### Spaced Repetition Schedule
- **Day 1:** Learn concept + code examples
- **Day 3:** Review notes + rebuild from memory
- **Week 1:** Apply in real project
- **Month 1:** Teach concept to someone else

---

## 7. Debugging Workflow

### Read Error Message Carefully
```
"Argument of type X not assignable to Y"
→ Check what type TypeScript THINKS it is vs what you WANT
```

### Hover Over Variables in IDE
- See what TypeScript inferred
- Compare to what you expected

### Check Where Value Comes From
- **Props?** → Check parent component types
- **useState?** → Check what you gave to useState<T>
- **Function return?** → Check function signature

### Ask Yourself
- "Is there a clear value TypeScript can see?"
- "Did I type the VALUE or the SETTER?"
- "Am I creating or receiving this variable?"

---

## 8. Quick Reference Cheatsheet

### useState Patterns
```typescript
useState(false)  → boolean (inferred)
useState<User | null>(null)  → User or null
useState<User[]>([])  → array of Users

// NEVER:
useState<{value, setter}>  // ❌ Wrong!
```

### Common React Types
```typescript
React.MouseEvent<HTMLButtonElement>
React.ChangeEvent<HTMLInputElement>
React.FormEvent<HTMLFormElement>
React.Dispatch<React.SetStateAction<T>>
React.ReactNode  // for children
```

### Function Typing
```typescript
(param: Type): ReturnType => {}
function name(param: Type): ReturnType {}

// Always type parameters, optionally type return
```

---

## 9. Practice Exercises

**Exercise 1: Simple Toggle**  
Create button that toggles disabled state

**Exercise 2: Form Validation**  
Type input values, error states, submit handler

**Exercise 3: Parent-Child State Sharing**  
Pass state + setter from parent to child as props

**Exercise 4: API Data Fetching**  
Type loading state, data state (User | null), error state

**Exercise 5: Complex Object State**  
Manage multi-field form with nested object state




# TypeScript State Setter Parameters - Notes

## Core Principle
```
const [state, setState] = useState<Type>(initialValue);

EVERYTHING MUST BE Type:
├─ state → Type
├─ initialValue → Type  
├─ setState(value) → value must be Type
└─ setState((prev) => result)
   ├─ prev → Type
   └─ result → Type
```

## The Setter Contract
```
setState accepts TWO forms:
├─ Direct Value: setState(newValue)
│  └─ newValue must be Type
│
└─ Callback Function: setState((prev) => returnValue)
   ├─ prev parameter → Type
   └─ returnValue → Type (MUST MATCH!)
```

## TypeScript Signature
```typescript
setState: (value: Type | ((prev: Type) => Type)) => void
                  ↑                       ↑
                  Direct                  Function return
                  MUST be Type           MUST be Type
```

## Examples by Type

### Boolean State
```typescript
const [disabled, setDisabled] = useState<boolean>(false);

setDisabled(true);              // ✅ Direct: boolean
setDisabled((prev) => !prev);   // ✅ Callback returns: boolean
setDisabled("yes");             // ❌ String ≠ boolean
```

### Number State
```typescript
const [count, setCount] = useState<number>(0);

setCount(5);                       // ✅ Direct: number
setCount((prev) => prev + 1);      // ✅ Returns: number
setCount((prev) => prev.toString()); // ❌ Returns: string
```

### String State
```typescript
const [name, setName] = useState<string>("");

setName("John");                  // ✅ Direct: string
setName((prev) => prev + " Doe"); // ✅ Returns: string
setName(123);                     // ❌ Number ≠ string
```

### Array State
```typescript
type Task = { name: string; completed: boolean }
const [tasks, setTasks] = useState<Task[]>([]);

setTasks([{ name: "Buy milk", completed: false }]); // ✅ Direct: Task[]
setTasks((prev) => [...prev, newTask]);             // ✅ Returns: Task[]
setTasks((prev) => [prev, newTask]);                // ❌ Returns: Task[][] (nested!)
setTasks(newTask);                                  // ❌ Task ≠ Task[]
```

### Object State
```typescript
type User = { name: string; age: number }
const [user, setUser] = useState<User>({ name: "", age: 0 });

setUser({ name: "John", age: 25 });           // ✅ Direct: User
setUser((prev) => ({ ...prev, age: 30 }));    // ✅ Returns: User
setUser({ name: "John" });                    // ❌ Missing 'age'
setUser((prev) => prev.age);                  // ❌ Returns: number
```

## Common Mistakes

### Mistake 1: Not Spreading Arrays
```typescript
// ❌ Creates nested array: Task[][]
setTasks((prev) => [prev, newTask]);

// ✅ Spreads elements: Task[]
setTasks((prev) => [...prev, newTask]);
```

### Mistake 2: Wrong Return Type
```typescript
// ❌ Returns string, expects Task[]
setTasks((prev) => "tasks");

// ✅ Returns Task[]
setTasks((prev) => [...prev]);
```

### Mistake 3: Mutating State
```typescript
// ❌ Mutates prev
setTasks((prev) => { prev.push(newTask); return prev; });

// ✅ Returns new array
setTasks((prev) => [...prev, newTask]);
```

### Mistake 4: Mixed Types in Array
```typescript
// ❌ Array contains boolean AND Task
setTasks((prev) => [...prev, true]);

// ✅ Array contains only Task objects
setTasks((prev) => [...prev, { name: "Task", completed: false }]);
```

## Understanding `prev` Parameter

### Key Facts
```
setTasks((prev) => result);

├─ prev is just a parameter name (can be anything)
├─ prev IS the current state value
├─ prev has the SAME type as state
├─ prev ONLY exists inside callback
└─ prev is read-only (don't mutate)
```

### Scope
```typescript
// ❌ prev doesn't exist here
console.log(prev);

setTasks((prev) => {
  // ✅ prev exists HERE
  console.log(prev);
  const task = prev[0];
  return [...prev, newTask];
});

// ❌ prev doesn't exist here
console.log(prev);
```

### Alternative Names
```typescript
setTasks((prev) => [...prev, newTask]);
setTasks((previousTasks) => [...previousTasks, newTask]);
setTasks((current) => [...current, newTask]);
setTasks((old) => [...old, newTask]);
// All identical - just different parameter names
```

## Using `prev` Inside Callback

### You CAN:
```typescript
setTasks((prev) => {
  // ✅ Read from prev
  const firstTask = prev[0];
  
  // ✅ Iterate over prev
  prev.forEach(t => console.log(t));
  
  // ✅ Store in variables
  const completed = prev.filter(t => t.completed);
  
  // ✅ Do calculations
  const count = prev.length;
  
  // ✅ MUST return new state
  return [...prev, newTask];
});
```

### You CANNOT:
```typescript
setTasks((prev) => {
  // ❌ DON'T mutate prev
  prev.push(newTask);
  prev[0].completed = true;
  
  // ❌ DON'T return mutated prev
  return prev;
  
  // ✅ ALWAYS return NEW array/object
  return [...prev, newTask];
});
```

## Reading TypeScript Errors

### Error Pattern
```
"Argument of type X is not assignable to parameter of type Y"

Translation: "You passed X, but it expects Y"

Steps:
1. What is X? (what you wrote)
2. What is Y? (what it expected)  
3. How are they different?
4. Fix the mismatch
```

### Common Indicators
```
| in type → Mixed types (usually wrong)
  Example: (Task[] | boolean)[] means array with BOTH arrays AND booleans

[] → Count brackets carefully
  Task[]   = array of Task
  Task[][] = array of arrays of Task (usually wrong)
```

## Mental Checklist

Before writing `setState((prev) => ...)`:
```
1. What type is my state? → Check useState<Type>
2. What is prev? → It's that Type
3. What must I return? → That same Type
4. Does my return match? → Verify!
```

## Key Takeaway
**The callback function passed to setter must return the exact same type as the state it's updating.**
```
const [x, setX] = useState<T>(initial);

x: T
setX(val): val must be T
setX((prev) => result): 
  └─ prev is T
  └─ result must be T
```