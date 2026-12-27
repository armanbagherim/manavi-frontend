import PageHero from "../_components/PageHero"
import JourneyStartSummary from "../_components/about-us/JourneyStartSummary"
import AboutUsContent from "../_components/about-us/AboutUsContent"
import OurMission from "../_components/about-us/OurMission"
import { getAboutUsData, getFaqs } from "./actions"
import StaticContent from "../_components/about-us/StaticContent"
import { FaqSection } from '@/components/shared'
import OurGoals from "../_components/about-us/OurGoals"


export default async function AboutUs() {
  const data = await getAboutUsData()
  const faqs = await getFaqs()

  return (
    <main className="flex flex-col">
      <PageHero hero_image={data.hero_image} hero_image_mobile={data.hero_image_mobile} />
      <JourneyStartSummary contentHtml={data.journey_start_summary} />
      <AboutUsContent contentHtml={data.about} video={data.about_video} />
      <OurMission contentHtml={data.our_mission} />
      <OurGoals goals={data.our_goals} fallbackImage={data.spiritual_goals_image || "/assets/abdi-spiritual-goals.jpg"} />
      {/* <StaticContent /> */}
      <FaqSection faqs={faqs} />
    </main>
  )
}
