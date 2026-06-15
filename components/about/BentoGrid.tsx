import Card1Story from './Card1Story'
import Card2Flip from './Card2Flip'
import Card3Specialization from './Card3Specialization'
import Card4SmartStack from './Card4SmartStack'

export default function BentoGrid() {
  return (
    <section className="pt-28 pb-16 px-4 md:px-8 max-w-[1200px] mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min max-w-5xl mx-auto">
        {/* Story — col-8, second on mobile (avatar peeks above fold first) */}
        <div className="order-2 md:order-1 md:col-span-8">
          <Card1Story />
        </div>

        {/* Avatar — col-4, first on mobile */}
        <div className="order-1 md:order-2 md:col-span-4">
          <Card2Flip />
        </div>

        {/* Quote — col-4, last on mobile (below specialization for context) */}
        <div className="order-4 md:order-3 md:col-span-4">
          <Card4SmartStack />
        </div>

        {/* Specialization — col-8, third on mobile */}
        <div className="order-3 md:order-4 md:col-span-8">
          <Card3Specialization />
        </div>
      </div>
    </section>
  )
}
