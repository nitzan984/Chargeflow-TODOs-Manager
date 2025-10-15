import type { User } from "../types"
import { cn } from "../lib/utils"

interface UserCardProps {
  user: User
  isSelected: boolean
  onShowTodos: (userId: number) => void
}

export function UserCard({ user, isSelected, onShowTodos }: UserCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-white p-6 shadow-sm transition-all duration-200",
        isSelected
          ? "border-blue-500 ring-2 ring-blue-200 shadow-md"
          : "border-gray-200 hover:border-gray-300 hover:shadow-md",
      )}
    >
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
          <p className="text-sm text-gray-600">@{user.username}</p>
        </div>

        <button
          onClick={() => onShowTodos(user.id)}
          className={cn(
            "w-full rounded-md px-4 py-2 text-sm font-medium transition-colors",
            isSelected ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200",
          )}
        >
          Show TODOs
        </button>
      </div>
    </div>
  )
}
