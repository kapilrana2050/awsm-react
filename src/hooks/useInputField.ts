import { ChangeEvent, useState } from "react"

export const useInputField = (
    initialValue?: string | number,
    config?: {
        type?: string,
        required?: boolean,
        clearable?: boolean
    }
) => {
    const [value, setValue] = useState(initialValue)

   const handleChange = (e: ChangeEvent) => {
      const target = e.target as HTMLInputElement
        setValue(target.value)
    }
    return {
        value,
        onChange: handleChange,
        required: config?.required,
    }
}