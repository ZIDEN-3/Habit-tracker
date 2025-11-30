'use client'

import { useState } from "react"
export default function Complete () {
    const [complete, setComplete] = useState(false)
    return (
        <div onClick={()=> setComplete(true)}>
            {
                !complete ? 'Incomplete' : 'Complete' || complete ? 'Complete' : 'Incomplete'
            }
        </div>
    )
}