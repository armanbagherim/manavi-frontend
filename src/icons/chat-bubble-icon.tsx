export default function ChatBubbleIcon({
  width = 28,
  height = 28,
  color = "currentColor",
}: {
  width?: number
  height?: number
  color?: string
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Chat bubble shape */}
      <path
        d="M12 2C6.477 2 2 6.477 2 12c0 1.592.37 3.095 1.028 4.428L2 22l5.572-1.028C8.905 21.63 10.408 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
        fill={color}
      />
      {/* Three dots inside the bubble */}
      <circle cx="8" cy="12" r="1.5" fill="white" />
      <circle cx="12" cy="12" r="1.5" fill="white" />
      <circle cx="16" cy="12" r="1.5" fill="white" />
    </svg>
  )
}

