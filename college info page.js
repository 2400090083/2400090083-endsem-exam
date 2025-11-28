
import React from 'react';

export default function CollegeInfo({ departments, faculty, contact }) {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-slate-900 text-white py-8">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-semibold">KL University — College Info</h1>
          <p className="mt-2 text-sm opacity-90">Department details, faculty, and contact information (SSG).</p>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-8">
        {/* Departments */}
        <h2 className="text-2xl font-medium mb-4">Departments</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {departments.map((d) => (
            <article key={d.id} className="bg-white rounded-lg shadow p-5">
              <h3 className="text-xl font-semibold">{d.name}</h3>
              <p className="mt-2 text-sm">{d.description}</p>
              <ul className="mt-3 text-sm space-y-1">
                <li><strong>Programs:</strong> {d.programs.join(', ')}</li>
                <li><strong>Strengths:</strong> {d.strengths.join(', ')}</li>
              </ul>
            </article>
          ))}
        </div>

        {/* Faculty */}
        <h2 className="text-2xl font-medium mt-10 mb-4">Faculty</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((f) => (
            <div key={f.email} className="bg-white rounded-lg shadow p-4 flex items-start gap-4">
              <img src={f.photo || '/placeholder-120.png'} alt={f.name} className="w-20 h-20 rounded-full object-cover flex-shrink-0" />
              <div>
                <h3 className="font-semibold">{f.name}</h3>
                <p className="text-sm">{f.designation} — <span className="italic">{f.specialization}</span></p>
                <p className="mt-2 text-sm"><strong>Email:</strong> <a href={`mailto:${f.email}`} className="text-sky-600">{f.email}</a></p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <h2 className="text-2xl font-medium mt-10 mb-4">Contact</h2>
        <div className="bg-white rounded-lg shadow p-6">
          <p><strong>Address:</strong> {contact.address}</p>
          <p className="mt-1"><strong>Phone:</strong> {contact.phone}</p>
          <p className="mt-1"><strong>Email:</strong> <a href={`mailto:${contact.email}`} className="text-sky-600">{contact.email}</a></p>
        </div>

      </section>

      <footer className="bg-slate-900 text-white py-6 mt-8">
        <div className="max-w-5xl mx-auto px-4 text-sm text-center">
          © {new Date().getFullYear()} KL University — All rights reserved.
        </div>
      </footer>
    </main>
  );
}

// SSG: getStaticProps
export async function getStaticProps() {
  // In real project you might fetch data from a CMS, local JSON file or external API.
  // Because this page must be statically generated, return all data at build time.

  const departments = [
    {
      id: 'cse',
      name: 'Computer Science & Engineering',
      description: 'Focuses on software, algorithms, and modern computing topics.',
      programs: ['B.Tech', 'M.Tech', 'PhD'],
      strengths: ['AI', 'Machine Learning', 'Data Science', 'Cloud']
    },
    {
      id: 'ece',
      name: 'Electronics & Communication Engineering',
      description: 'Covers electronics, communication systems and embedded design.',
      programs: ['B.Tech', 'M.Tech'],
      strengths: ['VLSI', 'Embedded Systems']
    }
  ];

  const faculty = [
    {
      name: 'Dr. Rajesh Kumar',
      designation: 'Professor',
      specialization: 'Artificial Intelligence',
      email: 'rajesh.cse@klu.edu',
      photo: '' // place a URL or a local public image path
    },
    {
      name: 'Dr. Priya Sharma',
      designation: 'Associate Professor',
      specialization: 'VLSI Design',
      email: 'priya.ece@klu.edu',
      photo: ''
    }
  ];

  const contact = {
    address: 'KL University, Vaddeswaram, Andhra Pradesh',
    phone: '+91 98765 43210',
    email: 'info@kluniversity.in'
  };

  return {
    props: {
      departments,
      faculty,
      contact
    }
  };
}
