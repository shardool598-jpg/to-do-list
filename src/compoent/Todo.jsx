import { useState } from "react";
import { MdAdd } from "react-icons/md";
import { addTodo, deleteTodo } from "../action";
import { useDispatch, useSelector } from "react-redux";
import { FaRegTrashAlt } from "react-icons/fa";

const Todo = () => {
  const [inputData, setInputData] = useState("");
  const list = useSelector((state) => state.todos.list); // Adjust based on your reducer
  const dispatch = useDispatch();

  const generateId = () => Date.now() + Math.random();

  const handleAddTodo = () => {
    if (inputData.trim() === "") return;
    dispatch(addTodo({ id: generateId(), data: inputData }));
    setInputData("");
  };

  return (
    <div className="main-div bg-[url('todo-img.jpeg')] bg-cover bg-no-repeat w-screen h-screen flex justify-center items-center">
      <div className="child-div mt-10 bg-white/80 p-6 rounded shadow-md w-[350px]">
        <h2 className="text-center text-xl font-bold mb-4">Add your List Here</h2>

        <div className="flex items-center mb-4">
          <input
            onChange={(e) => setInputData(e.target.value)}
            value={inputData}
            className="flex-grow px-3 py-2 border-2 border-amber-500 bg-amber-50 text-black rounded-md placeholder-black"
            type="text"
            placeholder="Add Item..."
          />
          <button
            type="button"
            onClick={handleAddTodo}
            className="ml-2 p-2 bg-amber-500 rounded-md text-white hover:bg-amber-600"
          >
            <MdAdd size={24} />
          </button>
        </div>

        <div className="space-y-3 max-h-64 overflow-y-auto">
          {list.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white border border-gray-200 px-3 py-2 rounded shadow-sm"
            >
              <span className="text-black break-words w-[80%]">{item.data}</span>
              <button
                type="button"
                onClick={() => dispatch(deleteTodo(item.id))}
                className="text-red-500 hover:text-red-700"
                aria-label="Delete"
              >
                <FaRegTrashAlt />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;
