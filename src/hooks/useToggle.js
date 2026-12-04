import { useState } from 'react';

export function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);
    const toggle = () => setValue(previous => !previous);
    return [value, toggle, setValue];
}