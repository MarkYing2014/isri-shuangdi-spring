import React from 'react';
import MainLayout from '../../components/layout/MainLayout';

export default function AboutPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">About Us</h1>
          <p className="text-xl max-w-3xl">
            Learn about Zhejiang ISRI Shuangdi Spring Co., LTD, a joint venture combining German engineering 
            excellence with Chinese manufacturing expertise.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Company</h2>
              <p className="text-gray-700 mb-4">
                Zhejiang ISRI Shuangdi Spring Co., LTD is a joint venture between ISINGHUASEN Group and 
                Zhejiang Shuangdi Spring Co., Ltd., combining the strengths of both organizations to create 
                a world-class spring manufacturing enterprise.
              </p>
              <p className="text-gray-700 mb-4">
                Founded with a vision to deliver innovation in concepts, technology, and management, we are 
                guided by people-oriented principles that place our customers, employees, and partners at 
                the heart of everything we do.
              </p>
              <p className="text-gray-700">
                Our mission is to supply high-performance springs for global automotive and industrial leaders, 
                meeting the most demanding requirements while maintaining the highest standards of quality and reliability.
              </p>
            </div>
            <div className="md:w-1/2 bg-gray-200 h-80 rounded-lg flex items-center justify-center">
              {/* Placeholder for company image */}
              <p className="text-gray-500">Company Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Our Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">Innovation</h3>
              <p className="text-gray-700">
                We continuously pursue new ideas, technologies, and methods to improve our products and processes, 
                staying at the forefront of spring manufacturing technology.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">Quality</h3>
              <p className="text-gray-700">
                We are committed to delivering products of the highest quality, meeting or exceeding international 
                standards and customer expectations through rigorous testing and quality control.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-800">People-Oriented</h3>
              <p className="text-gray-700">
                We value our employees, customers, and partners, fostering a culture of respect, collaboration, 
                and continuous improvement that drives our success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Our Leadership</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder for leadership team members - would be populated with actual data */}
            {[1, 2, 3].map((item) => (
              <div key={item} className="text-center">
                <div className="w-40 h-40 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-gray-400">Photo</span>
                </div>
                <h3 className="text-xl font-semibold">Executive Name</h3>
                <p className="text-gray-600">Position Title</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Our Certifications</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-20 flex items-center justify-center mb-4">
                <span className="text-blue-800 text-2xl font-bold">IATF16949</span>
              </div>
              <p className="text-gray-700">Automotive Quality Management System</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-20 flex items-center justify-center mb-4">
                <span className="text-blue-800 text-2xl font-bold">ISO14001</span>
              </div>
              <p className="text-gray-700">Environmental Management System</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-20 flex items-center justify-center mb-4">
                <span className="text-blue-800 text-2xl font-bold">ISO45001</span>
              </div>
              <p className="text-gray-700">Occupational Health and Safety Management</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-20 flex items-center justify-center mb-4">
                <span className="text-blue-800 text-2xl font-bold">ISO50001</span>
              </div>
              <p className="text-gray-700">Energy Management System</p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
