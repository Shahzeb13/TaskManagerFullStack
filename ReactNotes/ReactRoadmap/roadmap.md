React Learning Roadmap
│
├─ 1️⃣ Today’s Foundation (You just learned)
│   ├─ Components = Functions
│   │   ├─ Recreated every render
│   │   └─ Variables/functions inside = snapshot of render
│   ├─ State (useState)
│   │   ├─ Stored in React memory
│   │   ├─ Survives component rerenders
│   │   └─ Setter updates React memory
│   ├─ Closures
│   │   ├─ Functions inside component remember variables from render
│   │   ├─ May cause “one-step-behind” state
│   │   └─ Functional updater fixes stale state
│   ├─ Child-Parent State Flow
│   │   ├─ Child receives state/setter as props
│   │   ├─ Calling setter updates React memory → triggers rerender
│   │   └─ Child rerenders if props changed
│   ├─ Controlled Inputs
│   │   ├─ value tied to state
│   │   ├─ onChange updates state → rerender
│   │   └─ Heavy typing → debounce recommended
│   ├─ Event Object
│   │   └─ Contains info about user interaction (target, type, etc.)
│   └─ Key Mental Models
│       ├─ Component = recipe
│       ├─ State = ingredients in pantry
│       └─ Handlers = chef’s notes from that render (may be outdated)
│
├─ 2️⃣ Effects & Lifecycle (Next)
│   ├─ useEffect
│   │   ├─ Runs after render
│   │   ├─ Dependencies array controls when effect runs
│   │   └─ Cleanup function to avoid memory leaks
│   ├─ Lifecycle equivalents
│   │   ├─ Mount
│   │   ├─ Update
│   │   └─ Unmount
│   └─ Practical Uses
│       ├─ API calls
│       ├─ Timers/Intervals
│       └─ Subscriptions
│
├─ 3️⃣ Memoization & Optimization
│   ├─ useMemo → memoize expensive calculations
│   ├─ useCallback → memoize functions to avoid unnecessary rerenders
│   ├─ React.memo → prevent unnecessary child rerenders
│   └─ Why important: controlled inputs + closures = performance pitfalls
│
├─ 4️⃣ Advanced Forms
│   ├─ Multiple inputs / nested inputs
│   ├─ Validation
│   ├─ Arrays of inputs
│   ├─ Controlled vs uncontrolled
│   └─ Debounce for heavy inputs
│
├─ 5️⃣ Component Composition & Props Patterns
│   ├─ Children as functions
│   ├─ Render props
│   ├─ Prop drilling vs Context
│   └─ Lifting state up vs Context API
│
├─ 6️⃣ Context API & Global State
│   ├─ Avoid prop drilling
│   ├─ Share state across multiple components
│   └─ Combine with useReducer for complex state
│
├─ 7️⃣ Custom Hooks
│   ├─ Reusable logic
│   ├─ Examples:
│   │   ├─ Controlled input + debounce
│   │   ├─ Local storage state
│   │   └─ API fetching
│   └─ Hooks use closures heavily → reinforce today’s knowledge
│
├─ 8️⃣ Async State & Batched Updates
│   ├─ React 18 batches updates
│   ├─ Functional updater ensures latest state
│   └─ useReducer for complex state flows
│
└─ 9️⃣ Mental Shortcuts & Retention
    ├─ Always tie new concepts to closures & state memory
    ├─ Draw diagrams / timelines
    ├─ Code tiny experiments
    ├─ Associate scenarios with concepts (debounce, stale state, rerender)
    └─ Spaced repetition: 1d → 3d → 1w → 1m
