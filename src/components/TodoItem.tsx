import type { Todo } from "../types"
import { Check } from "lucide-react"
import { cn } from "../lib/utils"

interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50">
      <div
        className={cn(
          "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border-2 transition-colors",
          todo.completed ? "border-green-500 bg-green-500" : "border-gray-300 bg-white",
        )}
      >
        {todo.completed && <Check className="h-3.5 w-3.5 text-white" />}
      </div>

      <p
        className={cn(
          "flex-1 text-sm leading-relaxed",
          todo.completed ? "text-gray-500 line-through" : "text-gray-900",
        )}
      >
        {todo.title}
      </p>
    </div>
  )
}
