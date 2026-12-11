"use client"

import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Banner } from '@/types/banner'
import CustomVideo from "@/components/shared/custom-video"

type OurGoalItemProps = {
  goal: Banner
  className?: string
  ctaText?: string
}

const Content = ({ goal }: { goal: Banner }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl rounded-bl-none rounded-br-none md:rounded-bl-2xl md:rounded-br-2xl bg-neutral-900 h-full">
      {/* Course image */}
      {goal.image ? (
        <Image
          src={goal.image}
          alt={"banner"}
          width={1280}
          height={640}
          className="w-full h-full object-cover md:h-80"
          priority={false}
        />
      ) : goal.video ? (
        <CustomVideo video={goal.video} />
      ) : null}
    </div>
  )
}

export default function OurGoalItem({
  goal,
  className,
}: OurGoalItemProps) {

  return (
    <section className={cn("", className)} dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-12">

        {/* Right: Hero highlight */}
        <div className="order-1 md:col-span-8">
          {
            goal.url ? (
              <Link href={goal.url} className="block h-full">
                <Content goal={goal} />
              </Link>
            ) : (
              <Content goal={goal} />
            )
          }

        </div>
        {/* Left: Info card */}
        <Card className="order-2 md:col-span-4 rounded-3xl rounded-tr-none rounded-br-3xl md:rounded-br-none rounded-tl-none md:rounded-tl-3xl p-5 md:my-8">
          <h3 className="text-neutral-900" dangerouslySetInnerHTML={{ __html: goal.content ?? "" }}></h3>
        </Card>
      </div>
    </section>
  )
}


