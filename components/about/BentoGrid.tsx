import Card1Story from './Card1Story'
import Card2Flip from './Card2Flip'
import Card3Specialization from './Card3Specialization'
import Card4SmartStack from './Card4SmartStack'

export default function BentoGrid() {
  return (
    <section className="py-16 px-4 md:px-8 max-w-[1200px] mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7">
          <Card1Story />
        </div>
        <div className="md:col-span-5">
          <Card2Flip />
        </div>
        <div className="md:col-span-7">
          <Card3Specialization />
        </div>
        <div className="md:col-span-5">
          <Card4SmartStack />
        </div>
      </div>
    </section>
  )
}
