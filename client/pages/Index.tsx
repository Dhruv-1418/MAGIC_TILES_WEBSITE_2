import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ProductCategories from "@/components/sections/ProductCategories";
import Gallery from "@/components/sections/Gallery";
import WhyChoose from "@/components/sections/WhyChoose";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Layout from "@/components/site/Layout";

export default function Index() {
  return (
    <Layout>
      <Hero />
      <About />
      <ProductCategories />
      <Gallery />
      <WhyChoose />
      <Testimonials />
      <Contact />
    </Layout>
  );
}
