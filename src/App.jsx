import Navbar from "./components/Navbar"
import { use, useEffect, useState } from "react"
import { v4 as uuidv4 } from 'uuid';



function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showf, setshowfinish] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("todos")
    if (todostring) {
      settodos(JSON.parse(todostring))
    }
  }, [])

  const savetodo = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

 const fin =()=>{
  setshowfinish(!showf)
 }

  const handle = (e) => {
    settodo(e.target.value)
  }

  const handleadd = () => {
    settodos([...todos, { id: uuidv4(), todo, iscomplete: false }])

    console.log(todos);
    savetodo()
  }
  const handleedit = (e, id) => {
    const edit = todos.filter(item => item.id === id)
    settodo(edit[0].todo)
    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newtodo = todos.filter(item => item.id !== id)
    settodos(newtodo)
    savetodo()

  }

  const handledelete = (e, id) => {
    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newtodo = todos.filter(item => item.id !== id)
    settodos(newtodo)
    console.log(newtodo);
    savetodo()

  }



  const handlecheck = (e) => {
    let id = e.target.name
    console.log(id);

    let index = todos.findIndex(item => {
      return item.id === id;
    })
    console.log(index);

    let newtodo = [...todos]
    newtodo[index].iscomplete = !newtodo[index].iscomplete
    settodos(newtodo)
    console.log(newtodo);
    savetodo()

  }
  return (
    <>
      <Navbar />
      <div className=" cont w-1/2 mx-auto my-5 bg-purple-600 p-5 rounded-xl min-h-[80vh]">
        <div className="addtodo text-white">
          <h2 className="text-lg font-bold text-white">Add Todos</h2>
          <input value={todo} onChange={handle} type="text" className=" bg-black rounded  mt-2 w-1/2" />
          <button onClick={handleadd} className="mx-3 px-2 font-bold rounded-lg bg-purple-400 hover:bg-purple-300" >Add</button>
        </div>
        <h2 className="text-lg font-bold text-white">your todos</h2>

        <div className="Todos">
          <div>
            show finsh   <input type="checkbox"  onChange={fin} checked={showf} />
          </div>
          {todos.map(item => {


            return (showf || !item.iscomplete) && <div key={item.id} className="todo flex w-1/2 justify-between my-5">

              <input name={item.id} onChange={handlecheck} type="checkbox" value={todo.iscomplete} />
              <div className={item.iscomplete ? "line-through" : ""}>{item.todo}
              </div>
              <div className="button">
                <button onClick={(e) => { handleedit(e, item.id) }} className="mx-3 px-2 font-bold rounded-lg bg-purple-400 hover:bg-purple-300">edit</button>
                <button onClick={(e) => { handledelete(e, item.id) }} className="mx-3 px-2 font-bold rounded-lg bg-purple-400 hover:bg-purple-300">delete</button>
              </div>

            </div>
          })}

        </div>
      </div>
    </>
  )
}

export default App
