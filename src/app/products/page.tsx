import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '../../components/layout/MainLayout';

export default function ProductsPage() {
  // Sample product categories - these would be replaced with actual categories from the database
  const productCategories = [
    {
      id: 1,
      name: 'Automotive Suspension Springs',
      description: 'High-performance suspension springs for automotive applications with superior durability and load capacity.',
      image: '/placeholder-spring.jpg',
      slug: 'automotive-suspension'
    },
    {
      id: 2,
      name: 'Valve Springs',
      description: 'Precision-engineered valve springs for engines, ensuring optimal performance under high-stress conditions.',
      image: '/placeholder-spring.jpg',
      slug: 'valve-springs'
    },
    {
      id: 3,
      name: 'Industrial Compression Springs',
      description: 'Robust compression springs designed for industrial machinery and equipment.',
      image: '/placeholder-spring.jpg',
      slug: 'industrial-compression'
    },
    {
      id: 4,
      name: 'Torsion Springs',
      description: 'Specialized torsion springs providing rotational force for various mechanical applications.',
      image: '/placeholder-spring.jpg',
      slug: 'torsion-springs'
    },
    {
      id: 5,
      name: 'Custom Springs',
      description: 'Tailored spring solutions designed to meet specific requirements and applications.',
      image: '/placeholder-spring.jpg',
      slug: 'custom-springs'
    },
    {
      id: 6,
      name: 'Heavy-Duty Springs',
      description: 'Engineered for extreme conditions and heavy loads in specialized industrial applications.',
      image: '/placeholder-spring.jpg',
      slug: 'heavy-duty'
    }
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl max-w-3xl">
            Discover our comprehensive range of high-performance springs designed for global automotive 
            and industrial applications. Each product represents our commitment to innovation, quality, 
            and engineering excellence.
          </p>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category) => (
              <div key={category.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gray-200 relative">
                  {/* Replace with actual product images when available */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <span>Product Image</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <Link 
                    href={`/products/${category.slug}`}
                    className="inline-block bg-blue-800 text-white hover:bg-blue-700 transition-colors px-4 py-2 rounded font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Quality Assurance</h2>
              <p className="text-gray-700 mb-4">
                At Zhejiang ISRI Shuangdi Spring Co., LTD, we maintain the highest standards of quality 
                through rigorous testing and certification processes. Our products meet or exceed 
                international standards, including:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-700">
                <li>IATF16949 Automotive Quality Management</li>
                <li>ISO14001 Environmental Management</li>
                <li>ISO45001 Occupational Health and Safety</li>
                <li>ISO50001 Energy Management</li>
              </ul>
              <p className="text-gray-700">
                Every spring undergoes comprehensive testing for durability, load capacity, and 
                performance under various conditions before leaving our facility.
              </p>
            </div>
            <div className="md:w-1/2 bg-gray-200 h-80 rounded-lg flex items-center justify-center">
              {/* Placeholder for quality testing image */}
              <p className="text-gray-500">Quality Testing Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Need a Custom Spring Solution?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our engineering team can design and manufacture custom springs tailored to your specific requirements.
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-white text-blue-800 hover:bg-blue-50 transition-colors px-8 py-3 rounded-md font-medium text-lg"
          >
            Contact Our Engineers
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
