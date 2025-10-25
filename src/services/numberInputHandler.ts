import { ref } from 'vue'

export const useNumberInput = () => {
  const inputValue = ref<string>('')
  const invalidChars = ['-', '+', 'e']

  const onInput = (event: Event) => {
    const target = event.target as HTMLInputElement
    const originalValue = target.value

    // Preserve cursor position
    const cursorPosition = target.selectionStart

    // Replace invalid characters
    // eslint-disable-next-line no-useless-escape
    const newValue = originalValue.replace(/[e\+\-]/gi, '')

    // Only update the value if it has changed
    if (newValue !== originalValue) {
      target.value = newValue
      inputValue.value = newValue

      // Restore cursor position
      if (cursorPosition !== null) {
        target.setSelectionRange(cursorPosition, cursorPosition)
      }
    } else {
      inputValue.value = originalValue
    }
  }

  const onKeydown = (event: KeyboardEvent) => {
    if (invalidChars.includes(event.key)) {
      event.preventDefault()
    }
  }

  return {
    inputValue,
    onInput,
    onKeydown
  }
}
