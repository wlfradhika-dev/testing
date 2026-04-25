import {useState, useEffect, useRef, useReducer ,useCallback,memo,useMemo   } from 'react'
// import './App.css'


function MyCar() {
  const [brand, setBrand] = useState("Ford");
  const [model, setModel] = useState("Mustang");
  const [year, setYear] = useState("1964");
  const [color, setColor] = useState("red");

  return (
      <>
        <h1>My {brand}</h1>
        <p>
          It is a {color} {model} from {year}.
        </p>
      </>
  )
}
function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 5000);
  });
  return <h1>I've rendered {count} times!</h1> ;
}


//use state ===> to manage the state and update the
function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    );
}

// use Ref
function InputError() {
    const inputRef = useRef();

    return (
        <div>

            <input type="text" ref={inputRef}/>
            <button onClick={() => inputRef.current.focus()}>Click</button>
        </div>
    );
}

const initialState = {
    name: "",
    email: ""
};

///Reducer
//to store all the value in one array,object same as usestate
function reducer(state, action) {
    return {
        ...state,
        [action.field]: action.value
    };
}

function Form() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <h1>Use Reducer</h1>
        <form>
            <input placeholder='enter name' type="text"
                value={state.name}
                onChange={(e) =>
                    dispatch({ field: "name", value: e.target.value })
                }
            />
            <br/><br/>
            <input
                value={state.email} placeholder={"enter email"} type="text"
                onChange={(e) =>
                    dispatch({ field: "email", value: e.target.value })
                }
            />
        </form>
            <ul>
                <li>Name : {state.name}</li>
                <li>Email : {state.email}</li>
            </ul>
        </div>
    );
}

//use callback
const TodoItem = memo(({ todo, onDelete }) => {
    console.log("Rendered:", todo.text);

    return (
        <li>
            {todo.text}
            <button onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
    );
});

function CounterCall() {
    const [todos, setTodos] = useState([
        { id: 1, text: "Learn React" },
        { id: 2, text: "Learn Hooks" }
    ]);

    const [count, setCount] = useState(0);

    // ✅ Stable function reference
    const handleDelete = useCallback((id) => {
        setTodos(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>

            <ul>
                {todos.map(todo => (
                    <TodoItem key={todo.id} todo={todo} onDelete={handleDelete} />
                ))}
            </ul>
        </div>
    );
}

//use memo
function MemoCall() {
const [count, setCount] = useState(0);
const [number, setNumber] = useState(5);

// Expensive calculation
const squaredValue = useMemo(() => {
    console.log("Calculating...");
    return number * number;
}, [number]); // only runs when 'number' changes

return (
    <div>
        <h2>Square: {squaredValue}</h2>

        <button onClick={() => setNumber(n => n + 1)}>
            Change Number
        </button>

        <button onClick={() => setCount(c => c + 1)}>
            Increment Count ({count})
        </button>
    </div>
);
}
function App() {

  return (
    <>
   <MyCar></MyCar>
      <Timer/>
      <Counter/>
      <InputError/>
      <Form/>
      <CounterCall/>
      <MemoCall/>

    </>
  )
}

export default App
