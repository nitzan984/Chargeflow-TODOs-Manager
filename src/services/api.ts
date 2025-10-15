import type { User, Todo } from "../types"

const API_BASE_URL = "https://jsonplaceholder.typicode.com"

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${API_BASE_URL}/users`)
  if (!response.ok) {
    throw new Error("Failed to fetch users")
  }
  return response.json()
}

export const fetchUserTodos = async (userId: number): Promise<Todo[]> => {
  const response = await fetch(`${API_BASE_URL}/todos?userId=${userId}`)
  if (!response.ok) {
    throw new Error("Failed to fetch todos")
  }
  return response.json()
}