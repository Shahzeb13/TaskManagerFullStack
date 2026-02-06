React Components & State
│
├─ Components = Functions
│   ├─ Recreated every render
│   ├─ Variables & functions inside = snapshots of that render
│   └─ State lives in React memory, not in function
│
├─ State & Closures
│   ├─ useState stores state in memory
│   ├─ Functions inside component = closures
│   │   ├─ Capture variables from render snapshot
│   │   └─ Can cause “one-step-behind” behavior
│   ├─ Fix stale closure: Functional Updater
│   │   └─ setState(prev => [...prev, newValue])
│   └─ Closure concept: function + remembered variables
│
├─ Controlled Components
│   ├─ Input value tied to state
│   │   └─ <input value={input} onChange={e => setInput(e.target.value)} />
│   ├─ Every keystroke triggers re-render
│   ├─ Safe but can be heavy → debounce
│   └─ Debounce = wait for pause before acting
│       ├─ Useful for search inputs, API calls, scroll, resize
│       └─ Reduces unnecessary renders or expensive computations
│
├─ Passing State to Children
│   ├─ Parent owns state
│   ├─ Pass setter & state as props
│   │   └─ <Child tasks={tasks} setTasks={setTasks} />
│   ├─ Child calls setter → updates React memory , Parent re-renders
│   └─ Child rerenders if props changed
│
├─ Rerender Flow
│   ├─ Parent owning state rerenders on setState
│   ├─ Children rerender if they receive updated props
│   ├─ Functional updater ensures latest state even in closures
│   └─ React.memo can prevent unnecessary child rerenders
│
├─ Event Objects
│   ├─ JS generates event object for user actions
│   ├─ Contains:
│   │   ├─ target element
│   │   ├─ event type
│   │   └─ other info (coordinates, keys pressed, etc.)
│   └─ Used in handlers: onChange, onClick
│
├─ Controlled vs Uncontrolled
│   ├─ Controlled = state drives input
│   ├─ Uncontrolled = ref-driven, no rerenders per key
│   └─ Controlled preferred for validation, syncing
│
├─ Mental Shortcuts
│   ├─ Components = functions → recreated every render
│   ├─ State = React memory → survives renders
│   ├─ Handlers = closures → remember snapshot
│   ├─ Functional updater → always latest state
│   ├─ Child calling setter → parent + child rerender
│   └─ Debounce → wait for user pause to act
│
├─ Common Scenarios to Remember
│   ├─ Typing search box → debounce
│   ├─ Fast Add clicks → functional updater
│   ├─ Child mutates parent → closures & rerender flow
│   ├─ Controlled inputs → rerender every keystroke
│   └─ Batch updates → can cause one-step-behind if not using prev
│
└─ Notes & Retention Tips
    ├─ Write in your own words
    ├─ Draw diagrams & timelines
    ├─ Code tiny experiments
    ├─ Link scenarios to concepts
    └─ Use spaced repetition (review 1d → 3d → 1w → 1m)


├─ State Setters & Immutability
│   ├─ setState replaces state; it does NOT mutate the existing array/object
│   ├─ Never mutate directly:
│   │   ├─ tasks.push("newTask") ❌
│   │   ├─ tasks[0] = "changed" ❌
│   │   └─ splice, pop, direct assignment ❌
│   ├─ Always replace with a new array/object:
│   │   ├─ Add item: setTasks(prev => [...prev, newTask]) ✅
│   │   ├─ Remove item: setTasks(prev => prev.filter((_, i) => i !== index)) ✅
│   │   ├─ Replace all: setTasks(newTasks) ✅
│   │   └─ Merge arrays: setTasks(prev => [...prev, ...otherArray]) ✅
│   ├─ Why React prefers replacement:
│   │   ├─ Detects change by object reference, not content
│   │   ├─ Mutation keeps old reference → React may not rerender
│   │   └─ Replacement gives new reference → React triggers rerender
│   ├─ Analogy: React = fashion-conscious friend
│   │   ├─ Mutation = patching old clothes ❌
│   │   └─ Replacement = brand new outfit ✅
│   ├─ Functional updater prevents stale closures:
│   │   └─ setTasks(prev => [...prev, newTask]) ensures latest state
│   └─ TypeScript tip:
│       ├─ Correct: setTasks((prev: string[]) => [...prev, newTask])
│       └─ ❌ Do not write [...prev: string[]] inside runtime code



├─ React Elements & Virtual DOM
│   ├─ React element = plain JS object, not a DOM node
│   │   └─ Example: React.createElement("div", {className:"x"}, "Hello")
│   │       → { type: "div", props: { className: "x", children: "Hello" }, key: null, ref: null }
│   ├─ Virtual DOM = tree of React element objects
│   │   └─ Built in memory for reconciliation
│   ├─ JSX = syntactic sugar for React.createElement
│   │   └─ <div>Hello</div> → React.createElement("div", null, "Hello")
│   ├─ React diffs **previous virtual DOM** vs **current virtual DOM**
│   │   └─ Finds minimal changes to update real DOM
│   ├─ Real DOM is only updated with these minimal patches
│   └─ Benefits:
│       ├─ Fast updates
│       ├─ Avoids expensive full DOM re-render
│       └─ Keeps UI consistent with state efficiently

├─ Virtual DOM Diffing Flow
│   ├─ First render: JSX → React.createElement → Virtual DOM → Real DOM
│   ├─ State/props update: new Virtual DOM created
│   ├─ React compares old Virtual DOM vs new Virtual DOM
│   ├─ Finds minimal changes → updates real DOM
│   ├─ Old Virtual DOM discarded after diff
│   └─ Real DOM never compared directly

React Hooks & Lifecycle — Master Concept Sheet
│
├─ What Hooks Are
│   ├─ Special functions provided by React
│   ├─ Allow functional components to use React features
│   ├─ Bridge between plain JS functions and React internals
│   ├─ Replace class component capabilities
│   └─ Turn functional components into fully powered components
│
├─ Why Hooks Exist
│   ├─ Before Hooks
│   │   ├─ Functional components were "dumb"
│   │   │   ├─ No memory
│   │   │   ├─ No lifecycle
│   │   │   └─ UI-only
│   │   └─ Class components handled state & lifecycle
│   └─ After Hooks
│       ├─ Functional components get superpowers
│       ├─ Can store state
│       ├─ Can handle lifecycle
│       └─ Can run side effects
│
├─ Component Lifecycle
│   ├─ Mount
│   │   └─ Component appears on screen
│   ├─ Update
│   │   └─ State or props change → re-render
│   └─ Unmount
│       └─ Component removed from screen
│
├─ Class Lifecycle (Old React)
│   ├─ componentDidMount
│   ├─ componentDidUpdate
│   └─ componentWillUnmount
│
├─ useEffect — Lifecycle Replacement
│   ├─ Runs AFTER render
│   ├─ Handles side effects
│   ├─ Dependency array controls WHEN it runs
│   ├─ Cleanup function handles unmount
│   └─ Replaces ALL class lifecycle methods
│
├─ useEffect Dependency Behavior
│   ├─ No dependency array
│   │   └─ Runs after every render
│   ├─ Empty array []
│   │   └─ Runs once on mount
│   ├─ With dependencies [x]
│   │   └─ Runs when x changes
│   └─ Cleanup function
│       ├─ Runs before next effect
│       └─ Runs on unmount
│
├─ Why Side Effects Are Separated
│   ├─ Rendering must be pure
│   ├─ Rendering must be fast
│   ├─ Rendering must be predictable
│   ├─ Side effects are slow/unpredictable
│   ├─ Side effects can block UI
│   └─ useEffect runs side effects AFTER paint
│
├─ Side Effects Examples
│   ├─ API calls
│   ├─ Timers / intervals
│   ├─ Event listeners
│   ├─ Subscriptions
│   └─ DOM mutations
│
├─ useState — State & Memory
│   ├─ Requests state from React
│   ├─ React stores state in internal memory
│   ├─ State persists across re-renders
│   ├─ Setter function notifies React
│   ├─ React compares old vs new state
│   ├─ If changed → component marked dirty
│   ├─ Re-render scheduled
│   └─ UI updated if needed
│
├─ State Storage Rules
│   ├─ State is NOT stored inside component
│   ├─ React owns the state
│   ├─ Component only reads state
│   ├─ Direct mutation does NOT trigger re-render
│   └─ Only setter can notify React
│
├─ Other Ways to Store Values
│   ├─ useState
│   │   └─ Reactive state (re-render)
│   ├─ useReducer
│   │   └─ Reactive state for complex logic
│   ├─ useRef
│   │   └─ Persistent value (NO re-render)
│   └─ useContext
│       └─ Reads shared/global state
│
├─ How React Knows State Changed
│   ├─ Setter function is called
│   ├─ React updates internal memory
│   ├─ React marks component dirty
│   ├─ React schedules re-render
│   ├─ Component function re-runs
│   └─ Virtual DOM diff happens
│
├─ Hooks Internal Tracking
│   ├─ React keeps an internal hook list
│   ├─ Hooks are stored by CALL ORDER
│   ├─ NOT by hook name
│   ├─ Same order required every render
│   └─ Order mismatch breaks state mapping
│
├─ Rules of Hooks
│   ├─ Only call hooks at top level
│   │   └─ Ensures same hook order
│   ├─ No hooks in loops or conditions
│   │   └─ Prevents order mismatch
│   ├─ Only call hooks in React components
│   └─ Or inside custom hooks
│
├─ Why Call Order Matters
│   ├─ React assigns hooks by index
│   ├─ First hook → slot 0
│   ├─ Second hook → slot 1
│   ├─ Order must stay same
│   └─ Otherwise wrong state goes to wrong hook
│
└─ Big Picture Summary
    ├─ Hooks are instructions, not storage
    ├─ React owns state & lifecycle
    ├─ Functional components re-run every render
    ├─ Hooks reconnect them to React memory
    └─ Call order is the backbone of hooks
