import type { Todo } from "../types"
import { TodoItem } from "./TodoItem"
import { Loader2 } from "lucide-react"

interface TodoListProps {
  todos: Todo[]
  isLoading: boolean
  hideCompleted: boolean
}

export function TodoList({ todos, isLoading, hideCompleted }: TodoListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    )
  }

  const filteredTodos = hideCompleted ? todos.filter((todo) => !todo.completed) : todos

  if (filteredTodos.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
        <p className="text-gray-600">{hideCompleted ? "No incomplete todos found" : "No todos found"}</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}