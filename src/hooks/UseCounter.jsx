import { useState } from "react"

export const UseCounter = (minValue = 1, maxValue = 10, step = 1) => {
    const [count, setCount] = useState(minValue)

    const decrementar = () => {
        if (count > minValue) {
            setCount(count - step)
        }
    }

    const incrementar = () => {
        if (count < maxValue) {
            setCount(count + step)
        }
    }

    return { count, incrementar, decrementar }
}
