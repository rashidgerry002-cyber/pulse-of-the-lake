import HeroSection from '@/components/sections/HeroSection';
import CinematicIntro from '@/components/sections/CinematicIntro';
import EventCategories from '@/components/sections/EventCategories';
import StatsSection from '@/components/sections/StatsSection';
import GallerySection from '@/components/sections/GallerySection';
import BookingSection from '@/components/sections/BookingSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import MusicGenres from '@/components/sections/MusicGenres';
import SocialFeed from '@/components/sections/SocialFeed';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CinematicIntro />
      <EventCategories />
      <StatsSection />
      <GallerySection />
      <MusicGenres />
      <TestimonialsSection />
      <BookingSection />
      <SocialFeed />
      <CTASection />
    </>
  );
}
