import { contact } from "@/constants/contact"
import ChatBubbleIcon from "@/icons/chat-bubble-icon"
import { cn } from "@/lib/utils"

function isSafeExternalHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return parsed.protocol === "http:" || parsed.protocol === "https:"
  } catch {
    return false
  }
}

export default function SupportFab({ className }: { className?: string }) {
  const supportUrl = contact.bale

  if (!supportUrl || !isSafeExternalHttpUrl(supportUrl)) return null

  return (
    <div className={cn("fixed bottom-6 right-6 z-[60]", className)}>
      <a
        href={supportUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="پشتیبانی (بله)"
        title="پشتیبانی"
        className={cn(
          "flex items-center justify-center size-16 rounded-full",
          "bg-gradient-to-br from-secondary-400 to-secondary-500",
          "shadow-[0_8px_24px_rgba(217,167,28,0.35)]",
          "hover:shadow-[0_12px_32px_rgba(217,167,28,0.45)]",
          "transition-all duration-300 ease-out",
          "hover:scale-105 hover:-translate-y-0.5",
          "active:scale-95 active:translate-y-0",
          "group"
        )}
      >
        <span 
          className={cn(
            "flex items-center justify-center size-12 rounded-full bg-white",
            "transition-transform duration-300 ease-out",
            "group-hover:scale-105"
          )}
        >
          <ChatBubbleIcon width={28} height={28} color="#D9A71C" />
        </span>
      </a>
    </div>
  )
}


