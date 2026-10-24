import { useEffect, useState } from 'react'

interface ClockProps {
  timeZone: string
}

function format(timeZone: string) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date())
}

/** Local time where I am — updates on the minute. */
export function Clock({ timeZone }: ClockProps) {
  const [time, setTime] = useState(() => format(timeZone))

  useEffect(() => {
    const id = window.setInterval(() => setTime(format(timeZone)), 15_000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return <time className="clock">{time}</time>
}
