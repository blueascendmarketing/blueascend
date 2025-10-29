import React from 'react';
import ServiceCard from './ServiceCard';
import { SeoIcon, ContentIcon, EmailIcon, AdIcon, SocialIcon, WebIcon } from './icons/ServiceIcons';

const services = [
  {
    icon: <AdIcon />,
    title: 'Online Ad Campaigns',
    description: 'Drive targeted traffic and maximize ROI with strategic ad campaigns on Google, Meta, and other leading platforms.'
  },
  {
    icon: <SocialIcon />,
    title: 'Social Media Management',
    description: 'Build an engaging online community and grow your brand presence across all relevant social media platforms.'
  },
  {
    icon: <WebIcon />,
    title: 'Website Design & Optimization',
    description: 'We design and build beautiful, high-performing websites that are optimized for user experience and conversions.'
  },
  {
    icon: <SeoIcon />,
    title: 'SEO Optimization',
    description: 'Boost your visibility on search engines and attract organic traffic with our expert SEO strategies. We focus on sustainable growth and measurable results.'
  },
  {
    icon: <ContentIcon />,
    title: 'Content Creation',
    description: 'Engage your audience with high-quality, compelling content. From blog posts to video scripts, we create content that tells your story and converts.'
  },
  {
    icon: <EmailIcon />,
    title: 'Email Marketing',
    description: 'Nurture leads and build customer loyalty with targeted email campaigns. We design, write, and manage campaigns that drive action and deliver ROI.'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="bg-gray-50 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-black font-semibold tracking-wider uppercase">Our Services</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            What We Do
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            We offer a comprehensive suite of marketing services designed to grow your business.
          </p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon} 
              title={service.title} 
              description={service.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
