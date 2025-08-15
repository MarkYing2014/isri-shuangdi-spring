import Image from "next/image";
import MainLayout from "../components/layout/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="text-white py-16 md:py-24" style={{ backgroundColor: '#FF6600' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-headline-1 font-montserrat font-bold tracking-tight mb-4">
              Zhejiang ISRI Shuangdi Spring Co., LTD
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-white/90">
              A joint venture between ISINGHUASEN Group and Zhejiang Shuangdi Spring Co., Ltd.
            </p>
            <p className="text-lg mb-8">
              Innovation in concepts, technology, and management — guided by people-oriented principles. 
              Supplying high-performance springs for global automotive and industrial leaders.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/products" className="bg-white text-isri-orange font-medium py-3 px-6 rounded-md">
                View Products
              </a>
              <a href="/contact" className="border border-white text-white font-medium py-3 px-6 rounded-md">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="py-16 bg-section-bg">
        <div className="container mx-auto px-4">
          <h2 className="text-headline-2 font-montserrat font-bold text-center mb-12">OUR STRENGTHS</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* National High-Tech Enterprise */}
            <div className="card">
              <div className="flex items-center mb-4">
                <span className="text-accent-blue mr-3 text-2xl">⭐</span>
                <h3 className="text-micro-header uppercase tracking-wider font-semibold">National High-Tech Enterprise</h3>
              </div>
              <p className="text-subtext">
                Recognized for innovation and R&D leadership in spring technology and manufacturing.
              </p>
            </div>
            
            {/* Certified Systems */}
            <div className="card">
              <div className="flex items-center mb-4">
                <span className="text-success-green mr-3 text-2xl">✓</span>
                <h3 className="text-micro-header uppercase tracking-wider font-semibold">Certified Systems</h3>
              </div>
              <p className="text-subtext">
                IATF16949, ISO14001, ISO45001, ISO50001 certified operations ensuring quality and sustainability.
              </p>
            </div>
            
            {/* Technical Expertise */}
            <div className="card">
              <div className="flex items-center mb-4">
                <span className="text-accent-blue mr-3 text-2xl">⚙️</span>
                <h3 className="text-micro-header uppercase tracking-wider font-semibold">Technical Expertise</h3>
              </div>
              <p className="text-subtext">
                Team of professors, doctors, and senior engineers with advanced testing capabilities.
              </p>
            </div>
            
            {/* Global Partner */}
            <div className="card">
              <div className="flex items-center mb-4">
                <span className="text-accent-blue mr-3 text-2xl">🌐</span>
                <h3 className="text-micro-header uppercase tracking-wider font-semibold">Global Partner</h3>
              </div>
              <p className="text-subtext">
                Serving automotive, aerospace, rail, marine industries and more across the globe.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-headline-2 font-montserrat font-bold mb-6">ABOUT OUR COMPANY</h2>
              <p className="text-text mb-4">
                Zhejiang ISRI Shuangdi Spring Co., LTD represents the perfect synergy between 
                German engineering excellence and Chinese manufacturing expertise.
              </p>
              <p className="text-text mb-6">
                As a joint venture, we combine advanced spring technology with efficient production 
                capabilities to deliver high-performance springs that meet the most demanding 
                requirements of global industries.
              </p>
              <a 
                href="/about" 
                className="btn-primary"
              >
                Learn More About Us
              </a>
            </div>
            <div className="md:w-1/2 bg-section-bg h-80 rounded-lg flex items-center justify-center">
              {/* Placeholder for company image */}
              <p className="text-subtext">Company Image</p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
