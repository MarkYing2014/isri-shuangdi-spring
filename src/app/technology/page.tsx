import React from 'react';
import MainLayout from '../../components/layout/MainLayout';

export default function TechnologyPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Technology</h1>
          <p className="text-xl max-w-3xl">
            Discover the advanced technologies and innovative processes that make 
            Zhejiang ISRI Shuangdi Spring Co., LTD a leader in spring manufacturing.
          </p>
        </div>
      </section>

      {/* Innovation Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Innovation in Spring Technology</h2>
              <p className="text-gray-700 mb-4">
                At Zhejiang ISRI Shuangdi Spring Co., LTD, we combine German engineering precision with 
                Chinese manufacturing efficiency to create springs that meet the highest standards of 
                performance and reliability.
              </p>
              <p className="text-gray-700 mb-4">
                Our research and development team continuously explores new materials, designs, and 
                manufacturing processes to push the boundaries of what's possible in spring technology.
              </p>
              <p className="text-gray-700">
                This commitment to innovation has earned us recognition as a National High-Tech Enterprise, 
                reflecting our leadership in technological advancement within our industry.
              </p>
            </div>
            <div className="md:w-1/2 bg-gray-200 h-80 rounded-lg flex items-center justify-center">
              {/* Placeholder for technology image */}
              <p className="text-gray-500">Technology Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Technical Expertise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">Expert Team</h3>
              <p className="text-gray-700 mb-4">
                Our technical team includes professors, doctors, and senior engineers with decades of 
                combined experience in spring design and manufacturing.
              </p>
              <p className="text-gray-700">
                This expertise allows us to tackle complex engineering challenges and develop 
                innovative solutions tailored to our customers' specific requirements.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">Advanced Testing</h3>
              <p className="text-gray-700 mb-4">
                We employ state-of-the-art testing equipment and methodologies to ensure our springs 
                meet the most demanding performance specifications.
              </p>
              <p className="text-gray-700">
                From fatigue testing to load capacity analysis, our comprehensive testing protocols 
                verify every aspect of spring performance before products leave our facility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Our Manufacturing Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Material Selection</h3>
              <p className="text-gray-700">
                We source the highest quality materials, carefully selected based on the specific 
                requirements of each spring application.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Precision Engineering</h3>
              <p className="text-gray-700">
                Using advanced CAD/CAM systems, our engineers design springs with precise specifications 
                to meet performance requirements.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Advanced Manufacturing</h3>
              <p className="text-gray-700">
                State-of-the-art machinery and processes ensure consistent quality and precision 
                in every spring we produce.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-xl font-semibold mb-2">Heat Treatment</h3>
              <p className="text-gray-700">
                Specialized heat treatment processes optimize the mechanical properties of our springs 
                for durability and performance.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">5</div>
              <h3 className="text-xl font-semibold mb-2">Quality Testing</h3>
              <p className="text-gray-700">
                Rigorous testing protocols verify that every spring meets our exacting standards 
                for performance and reliability.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">6</div>
              <h3 className="text-xl font-semibold mb-2">Surface Treatment</h3>
              <p className="text-gray-700">
                Advanced surface treatments provide corrosion resistance and enhance the 
                performance characteristics of our springs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research & Development */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 bg-gray-200 h-80 rounded-lg flex items-center justify-center order-1 md:order-none">
              {/* Placeholder for R&D image */}
              <p className="text-gray-500">R&D Lab Image</p>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Research & Development</h2>
              <p className="text-gray-700 mb-4">
                Our dedicated R&D center is equipped with the latest technology and staffed by 
                experienced engineers focused on developing next-generation spring solutions.
              </p>
              <p className="text-gray-700 mb-4">
                We collaborate with leading universities and research institutions to stay at the 
                forefront of materials science and manufacturing technology.
              </p>
              <p className="text-gray-700">
                This commitment to continuous innovation enables us to provide our customers with 
                springs that deliver superior performance, longer service life, and greater value.
              </p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
