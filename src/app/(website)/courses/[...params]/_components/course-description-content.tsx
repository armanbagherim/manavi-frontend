import { CourseDetail } from '@/types/course'

interface CourseDescriptionContentProps {
  course: CourseDetail
  id: string
}

export const CourseDescriptionContent: React.FC<CourseDescriptionContentProps> = ({ course, id }) => {
  if (course.description_visible === false) {
    return null
  }
  // Use the description from the API
  const courseDescription =
    course.description ||
    `
    <h2 class="text-xl sm:text-2xl font-bold text-gray-900">این آموزه ها چه کمکی به زندگی ما می کند؟</h2>
    
    <p class="text-base sm:text-lg leading-relaxed text-gray-800 mb-6">
      اطلاعات بیشتری برای این دوره در دسترس نیست.
    </p>
  `

  return (
    <section
      id={id}
      className="relative rounded-3xl border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] p-6 lg:p-9 mb-8"
      style={{ scrollMarginTop: '112px' }}
    >
      <div className="absolute -top-16 -right-6 size-48 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative pt-4 pb-6">
        <article className="prose prose-lg sm:prose-xl max-w-none text-right">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
            این آموزه ها چه کمکی به زندگی ما می کند؟
          </h3>
          <div
            className="text-base sm:text-lg leading-relaxed text-gray-800"
            dangerouslySetInnerHTML={{ __html: courseDescription }}
          />
        </article>

        {/* Rich Content Section */}
        {course.rich_content && (
          <article className="prose prose-lg sm:prose-xl max-w-none text-right">
            <div
              className="text-base sm:text-lg leading-relaxed text-gray-800"
              dangerouslySetInnerHTML={{ __html: course.rich_content }}
            />
          </article>
        )}
      </div>
    </section>
  )
}