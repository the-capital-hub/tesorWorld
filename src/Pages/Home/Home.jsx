import React from 'react'
import HeroSection from '../../HomeComp/HeroSection/HeroSection'
import WelcomeSection from '../../HomeComp/WelcomeSection/WelcomeSection'
import CollectionsSection from '../../HomeComp/CollectionsSection/CollectionsSection'
import FeaturedProducts from '../../HomeComp/FeaturedProducts/FeaturedProducts'
import WhyChooseUs from '../../HomeComp/WhyChooseUs/WhyChooseUs'
import ProfessionalsSection from '../../HomeComp/ProfessionalsSection/ProfessionalsSection'
import PromiseSection from '../../HomeComp/PromiseSection/PromiseSection'
import LatestBlogs from '../../HomeComp/LatestBlogs/LatestBlogs'
import FAQSection from '../../HomeComp/FAQSection/FAQSection'
import BrandFilmSection from '../../HomeComp/BrandFilmSection/BrandFilmSection'

const Home = () => {
  return (
    <>
    <HeroSection/>
    <WelcomeSection/>
    <BrandFilmSection />

    <CollectionsSection/>
    <FeaturedProducts/>
    <WhyChooseUs/>
    <ProfessionalsSection/>
    <PromiseSection/>
    <LatestBlogs/>
    <FAQSection/>
    </>
  )
}

export default Home