interface FilterCheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export function FilterCheckbox({ checked, onChange }: FilterCheckboxProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
      />
      <span className="text-sm font-medium text-gray-700">Hide completed</span>
    </label>
  )
}