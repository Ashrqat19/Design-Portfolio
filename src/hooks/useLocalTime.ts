import { useEffect, useMemo, useState } from 'react'

export default function useLocalTime(timeZone: string) {
  const format = useMemo(
    () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }),
    [timeZone],
  )
  const [time, setTime] = useState(() => format.format(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setTime(format.format(new Date())), 15000)
    return () => window.clearInterval(id)
  }, [format])

  return time
}
