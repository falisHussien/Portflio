const projects = [
  { 
    name: 'Job Listing Website', 
    link: 'https://github.com/falisHussien/Jop-Listing-Api',
    description: 'Full-stack project: I built both frontend and backend using React, Node.js, and Express. It allows users to view and apply for job listings.' 
  },
  { 
    name: 'Car Website', 
    link: 'https://github.com/falisHussien/website-car',
    description: 'Frontend project: Built with HTML and CSS. I focused on responsive design and user-friendly layout for showcasing cars.' 
  },
  { 
    name: 'Coffee Shop Website', 
    link: 'https://github.com/falisHussien/coffee-website',
    description: 'Frontend project: I developed the frontend using HTML, CSS, and some basic JavaScript. Designed to present coffee menu and shop information.' 
  },
];

function Projects() {
  return (
    <section id="projects" className="py-20 bg-pink-50">
      <h2 className="text-4xl font-bold text-center mb-10">My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-20">
        {projects.map((project) => (
          <div 
            key={project.name} 
            className="p-6 border rounded shadow hover:shadow-lg transition duration-300 bg-pink-100"
          >
            <h3 className="text-2xl font-semibold mb-2">{project.name}</h3>
            <p className="text-gray-700 mb-4">{project.description}</p>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-pink-500 underline font-medium"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
