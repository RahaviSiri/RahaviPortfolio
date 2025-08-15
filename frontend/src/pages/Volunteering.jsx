import React from 'react';

const volunteeringData = [
  {
    title: 'Batch Representative',
    organization: 'Department of Computer Science & Engineering, University of Moratuwa',
    duration: 'Ongoing',
    image: '/batch-rep.jpg',
  },
  {
    title: 'Delegates Handling Committee Member',
    organization: 'SLIoT Competition 2025, SLIoT',
    duration: '2025',
    image: '/sliot.png',
  },
  {
    title: 'Editorial Committee for Radiance',
    organization: 'IEEE Women in Engineering',
    duration: 'Sep 2024 - Oct 2024',
    image: '/radiance.jpeg',
  },
  {
    title: 'Company Coordinator for Zone24/7',
    organization: 'CSE Career Fair',
    duration: 'January 29, 2025',
    image: '/zone247.jpg',
  },
  {
    title: 'Vice President',
    organization: 'Mora Exams By Tamil Students, University of Moratuwa',
    duration: '2024',
    image: '/vice-president.JPG',
  },
];

const Volunteering = () => {
  return (
    <div className="p-6">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-pink-300">Volunteer Experience</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {volunteeringData.map((item, index) => (
          <div key={index} className="flex items-center gap-4 p-4 border rounded shadow hover:shadow-lg transition">
            <img
              src={item.image}
              alt={item.title}
              className="w-30 h-30 object-cover rounded-full"
            />
            <div>
              <h3 className="font-semibold text-gray-200">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.organization}</p>
              <p className="text-sm text-gray-300">{item.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Volunteering;
