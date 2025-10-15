
import { useQuery } from "@tanstack/react-query"
import { useNavigate, useParams, useSearchParams } from "react-router-dom"
import { fetchUsers, fetchUserTodos } from "./services/api"
import { UserCard } from "./components/UserCard"
import { TodoList } from "./components/TodoList"
import { FilterCheckbox } from "./components/FilterCheckbox"

export default function App() {
  const navigate = useNavigate()
  const { userId } = useParams<{ userId: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedUserId = userId ? Number.parseInt(userId, 10) : null

  const hideCompleted = searchParams.get("hideCompleted") === "true"

  const { data: users = [], isLoading: isLoadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  })

  const { data: todos = [], isLoading: isLoadingTodos } = useQuery({
    queryKey: ["todos", selectedUserId],
    queryFn: () => fetchUserTodos(selectedUserId!),
    enabled: selectedUserId !== null,
  })

  const setHideCompleted = (checked: boolean) => {
    if (checked) {
      searchParams.set("hideCompleted", "true")
    } else {
      searchParams.delete("hideCompleted")
    }
    setSearchParams(searchParams)
  }

  const handleShowTodos = (userId: number) => {
    navigate(`/user/${userId}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">User TODOs Manager</h1>
          <p className="mt-2 text-gray-600">Select a user to view their todo list</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          <div className="lg:col-span-1">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Users</h2>
            {isLoadingUsers ? (
              <div className="flex items-center justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
              </div>
            ) : (
              <div className="space-y-4">
                {users.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    isSelected={user.id === selectedUserId}
                    onShowTodos={handleShowTodos}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            {selectedUserId ? (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    TODOs for {users.find((u) => u.id === selectedUserId)?.name}
                  </h2>
                  <FilterCheckbox checked={hideCompleted} onChange={setHideCompleted} />
                </div>
                <TodoList todos={todos} isLoading={isLoadingTodos} hideCompleted={hideCompleted} />
              </>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white">
                <p className="text-gray-500">Select a user to view their todos</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
