<template>
  <div class="home-page">
    <Navbar />
    <Hero />
    <Features />
    <HowItWorks />
    <Stats />
    <CTA />
    <Footer />
  </div>
</template>

<script>
import Navbar from '@/components/Navbar.vue'
import Hero from '@/components/Hero.vue'
import Features from '@/components/Features.vue'
import HowItWorks from '@/components/HowItWorks.vue'
import Stats from '@/components/Stats.vue'
import CTA from '@/components/CTA.vue'
import Footer from '@/components/Footer.vue'

export default {
  name: 'Home',
  components: {
    Navbar,
    Hero,
    Features,
    HowItWorks,
    Stats,
    CTA,
    Footer
  }
}
</script>

<style scoped>
.home-page {
  width: 100%;
  min-height: 100vh;
}
</style>


