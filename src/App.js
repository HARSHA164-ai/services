import React, { useState, useEffect } from 'react';

// Main App component
function App() {
  // State for current route to simulate routing
  // Initial state reflects the home page
  const [currentRoute, setCurrentRoute] = useState({ page: 'home' });

  // Function to navigate by updating the currentRoute state
  const navigate = (routeObject) => {
    setCurrentRoute(routeObject);
  };

  // --- Navbar Component ---
  const Navbar = () => {
    return (
      <nav className="bg-blue-800 p-4 text-white shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo Section */}
          <button onClick={() => navigate({ page: 'home' })} className="flex items-center space-x-2 focus:outline-none">
            <img src="/images/my-logo.png" alt="Company Logo" className="rounded-full h-16 w-17" />
            <span className="text-xl font-bold">BHUVAN SERVICES</span>
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6">
            <button onClick={() => navigate({ page: 'home' })} className="hover:text-blue-200 transition duration-300">Home</button>
            <button onClick={() => navigate({ page: 'services', category: 'construction' })} className="hover:text-blue-200 transition duration-300">Construction</button>
            <button onClick={() => navigate({ page: 'services', category: 'electrical' })} className="hover:text-blue-200 transition duration-300">Electrical</button>
            <button onClick={() => navigate({ page: 'services', category: 'packersMovers' })} className="hover:text-blue-200 transition duration-300">Packers & Movers</button>
            <button onClick={() => navigate({ page: 'about' })} className="hover:text-blue-200 transition duration-300">About Us</button>
            <button onClick={() => navigate({ page: 'contact' })} className="hover:text-blue-200 transition duration-300">Contact Us</button>
            <button onClick={() => navigate({ page: 'quote' })} className="bg-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-300">Get a Quote</button>
          </div>

          {/* Icons (Search, Cart, User) - Placeholder for now */}
          <div className="flex items-center space-x-4">
            <button className="text-white hover:text-blue-200 transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="text-white hover:text-blue-200 transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button onClick={() => navigate({ page: 'auth' })} className="text-white hover:text-blue-200 transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden">
            <button className="text-white focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    );
  };

  // --- ServiceCard Component ---
  const ServiceCard = ({ title, description, icon, linkRoute }) => {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
        <div className="text-5xl mb-4 text-blue-800">
          {icon} {/* This will render the emoji icon */}
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button
          onClick={() => navigate(linkRoute)}
          className="bg-blue-800 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300 font-semibold"
        >
          LEARN MORE
        </button>
      </div>
    );
  };

  // --- Home Page ---
  const Home = () => {
    return (
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section with Service Categories (Image Buttons) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Construction Services */}
          <div className="relative rounded-lg overflow-hidden shadow-lg group">
            <img
              src="/images/contoction.png"
              alt="Construction Services"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-4">
              <h2 className="text-2xl font-bold text-white mb-4">Construction Services</h2>
              <button
                onClick={() => navigate({ page: 'services', category: 'construction' })}
                className="bg-indigo-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition duration-300"
              >
                GET A FREE QUOTE
              </button>
            </div>
          </div>

          {/* Electrical Services */}
          <div className="relative rounded-lg overflow-hidden shadow-lg group">
            <img
              src="/images/electric.png"
              alt="Electrical Services"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-4">
              <h2 className="text-2xl font-bold text-white mb-4">Electrical Services</h2>
              <button
                onClick={() => navigate({ page: 'services', category: 'electrical' })}
                className="bg-indigo-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition duration-300"
              >
                GET A FREE QUOTE
              </button>
            </div>
          </div>

          {/* Packers & Movers Services */}
          <div className="relative rounded-lg overflow-hidden shadow-lg group">
            <img
              src="/images/packers.png"
              alt="Packers & Movers Services"
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-4">
              <h2 className="text-2xl font-bold text-white mb-4">Packers & Movers</h2>
              <button
                onClick={() => navigate({ page: 'services', category: 'packersMovers' })}
                className="bg-indigo-600 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition duration-300"
              >
                GET A FREE QUOTE
              </button>
            </div>
          </div>
        </section>

        {/* Service Cards Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">OUR SERVICES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ServiceCard
              title="Construction"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
              icon="🏗️" // Using emoji as icon for simplicity
              linkRoute={{ page: 'services', category: 'construction' }}
            />
            <ServiceCard
              title="Packers & Movers"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
              icon="🚚" // Using emoji as icon for simplicity
              linkRoute={{ page: 'services', category: 'packersMovers' }}
            />
            {/* You can add more ServiceCards here if needed */}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">REVIEWS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial Card 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
              <div className="flex text-yellow-500 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <img
                src="https://placehold.co/80x80/cccccc/ffffff?text=User1"
                alt="Abhiram"
                className="w-20 h-20 rounded-full object-cover mb-4"
              />
              <p className="text-gray-700 font-semibold">Abhiram</p>
              <p className="text-gray-500 text-sm">Customer</p>
            </div>

            {/* Testimonial Card 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
              <div className="flex text-yellow-500 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <img
                src="https://placehold.co/80x80/cccccc/ffffff?text=User2"
                alt="Manikanta"
                className="w-20 h-20 rounded-full object-cover mb-4"
              />
              <p className="text-gray-700 font-semibold">Manikanta</p>
              <p className="text-gray-500 text-sm">Customer</p>
            </div>

            {/* Testimonial Card 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center">
              <div className="flex text-yellow-500 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <img
                src="https://placehold.co/80x80/cccccc/ffffff?text=User3"
                alt="Yashwanth"
                className="w-20 h-20 rounded-full object-cover mb-4"
              />
              <p className="text-gray-700 font-semibold">Yashwanth</p>
              <p className="text-gray-500 text-sm">Customer</p>
            </div>
          </div>
        </section>

        {/* Footer Contact Info */}
        <section className="bg-gray-200 p-8 rounded-lg shadow-md text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Us</h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
              </svg>
              <span className="text-gray-700">983 7388428</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
              <span className="text-gray-700">Wither form</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-gray-700">Wielkeleup</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span className="text-gray-700">Inite map</span>
            </div>
          </div>
        </section>
      </div>
    );
  };

  // --- AboutUs Page ---
  const AboutUs = () => {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-lg text-gray-700 text-left">
          Learn more about our company and our commitment to providing reliable services.

          🏗️ About Bhuvan Services<br></br>
          Welcome to Bhuvan Services – your one-stop solution for trusted, professional, and affordable home and business services. We specialize in delivering high-quality solutions across four key service areas:<br></br>

          🔧 Our Services<br></br>
          1. Construction Services<br></br>
          From residential buildings to commercial projects, our expert construction team handles everything—from planning and material supply to execution and project management. We ensure your dream space becomes a reality, stress-free.<br></br>

          2. Electrical Services<br></br>
          Our certified electricians provide safe and reliable electrical installations, repairs, and maintenance for homes and businesses. Whether it's wiring, lighting, or troubleshooting—consider it done.<br></br>

          3. AMC (Annual Maintenance Contracts)<br></br>
          We offer comprehensive AMC plans for electrical systems, home appliances, and property maintenance—giving you year-round peace of mind.<br></br>

          4. Packers & Movers<br></br>
          Relocating made easy! Our experienced logistics team handles home and office shifting, packing, loading, transporting, and unpacking—carefully and professionally.<br></br>

          🔑 How to Access Our Services<br></br>
          Browse Services – Visit our Services page to explore details.<br></br>

          Book a Service – Fill out a quick form or call us directly.<br></br>

          Schedule & Confirm – Pick a date and time that fits your needs.<br></br>

          Relax – Our professionals will take care of the rest.<br></br>

          We ensure timely delivery, transparent pricing, and 100% satisfaction.<br></br>

          🎯 Our Vision<br></br>
          "To simplify daily life by providing trustworthy, end-to-end service solutions—ensuring every customer experiences comfort, safety, and peace of mind."<br></br>
          — Bhuvan Services<br></br>
        </p>
        <img
          src="/images/about.png"
          alt="About Us"
          className="mx-auto mt-8 rounded-lg shadow-md"
        />
      </div>
    );
  };

  // --- ContactUs Page ---
  const ContactUs = () => {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-8">
          Have questions? Reach out to us using the form below.
        </p>
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-left text-gray-700 font-bold mb-2">Name</label>
              <input type="text" id="name" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-left text-gray-700 font-bold mb-2">Email</label>
              <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="message" className="block text-left text-gray-700 font-bold mb-2">Message</label>
              <textarea id="message" rows="4" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="bg-blue-800 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300 font-semibold w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    );
  };

  // --- GetQuote Page ---
  const GetQuote = () => {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Get a Quote / Book Service</h1>
        <p className="text-lg text-gray-700 mb-8">
          Fill out the form below to get a personalized quote or book a service.
        </p>
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
          <form className="space-y-4">
            <div>
              <label htmlFor="serviceType" className="block text-left text-gray-700 font-bold mb-2">Service Type</label>
              <select id="serviceType" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select a Service</option>
                <option value="electrical">Electrical Services</option>
                <option value="construction">Construction Services</option>
                <option value="packers-movers">Packers & Movers</option>
              </select>
            </div>
            <div>
              <label htmlFor="details" className="block text-left text-gray-700 font-bold mb-2">Details of your request</label>
              <textarea id="details" rows="4" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition duration-300 font-semibold w-full">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    );
  };

  // --- Auth Page (Login/Signup) ---
  const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);

    const toggleForm = () => {
      setIsLogin(!isLogin);
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log(isLogin ? "Login submitted" : "Signup submitted");
      console.log(isLogin ? "Login functionality coming soon!" : "Signup functionality coming soon!");
    };

    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{isLogin ? "Login" : "Sign Up"}</h1>
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-sm mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-left text-gray-700 font-bold mb-2">Email</label>
              <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label htmlFor="password" className="block text-left text-gray-700 font-bold mb-2">Password</label>
              <input type="password" id="password" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            {!isLogin && (
              <div>
                <label htmlFor="confirm-password" className="block text-left text-gray-700 font-bold mb-2">Confirm Password</label>
                <input type="password" id="confirm-password" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>
            )}
            <button type="submit" className="bg-blue-800 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300 font-semibold w-full">
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>
          <p className="mt-4 text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={toggleForm} className="text-blue-800 hover:underline">
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    );
  };

  // --- AdminDashboard Page ---
  const AdminDashboard = () => {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
        <p className="text-lg text-gray-700">
          This is where you'll manage services, sub-services, and workers.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-blue-800 mb-2">Manage Services</h2>
            <p className="text-gray-600">Add, edit, or remove main service categories.</p>
            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Go to Services</button>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-blue-800 mb-2">Manage Sub-Services</h2>
            <p className="text-gray-600">Configure details for each sub-service.</p>
            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Go to Sub-Services</button>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-blue-800 mb-2">Manage Workers</h2>
            <p className="text-gray-600">Assign and track service personnel.</p>
            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Go to Workers</button>
          </div>
        </div>
      </div>
    );
  };

  // --- Service Data ---
  const allSubServices = {
    electrical: [
      {
        name: "Wiring and Rewiring",
        path: "wiring-rewiring",
        description: "Comprehensive wiring solutions for new constructions and old buildings.",
        fullDescription: "Our expert electricians provide safe and efficient wiring and rewiring services for residential and commercial properties. We ensure all work meets current safety standards and regulations, using high-quality materials for lasting results.",
        image: "/images/wiring.png",
        detailImage: "/images/wiring.png",
        price: "Starting from $150"
      },
      {
        name: "Appliance Installation",
        path: "appliance-installation",
        description: "Professional installation of all types of electrical appliances.",
        fullDescription: "Professional installation of various electrical appliances including ceiling fans, light fixtures, ovens, dishwashers, and more. We handle all connections and ensure proper functionality.",
        image: "/images/instalation.png",
        detailImage: "/images/instalation.png",
        price: "Starting from $80"
      },
      {
        name: "Panel Upgrades",
        path: "panel-upgrades",
        description: "Upgrading electrical panels for enhanced safety and capacity.",
        fullDescription: "Upgrade your electrical panel to meet modern power demands and improve safety. Essential for older homes or properties adding new high-power appliances.",
        image: "/images/panel.png",
        detailImage: "/images/panel.png",
        price: "Starting from $500"
      },
      {
        name: "Electrical Safety Inspections",
        path: "safety-inspections",
        description: "Thorough inspections to ensure your electrical system is safe and compliant.",
        fullDescription: "Comprehensive safety inspections to identify potential hazards, faulty wiring, or outdated components. We provide a detailed report and recommendations for necessary repairs.",
        image: "/images/safty.png",
        detailImage: "/images/safty.png",
        price: "Starting from $100"
      },
      {
        name: "Power Backup Solutions",
        path: "power-backup-solutions",
        description: "Installation of inverters, solar systems, and UPS for uninterrupted power.",
        fullDescription: "Installation of reliable power backup systems including inverters, solar panels, and UPS solutions to ensure uninterrupted power supply during outages.",
        image: "/images/backup.png",
        detailImage: "/images/backup.png",
        price: "Custom Quote"
      },
      {
        name: "Emergency Troubleshooting & Maintenance",
        path: "emergency-troubleshooting",
        description: "24/7 emergency services and routine maintenance for electrical issues.",
        fullDescription: "24/7 emergency electrical troubleshooting and prompt maintenance services to address sudden outages, short circuits, or other urgent electrical issues.",
        image: "/images/trable.png",
        detailImage: "/images/trable.png",
        price: "Emergency Callout + Hourly Rate"
      },
    ],
    construction: [
      {
        name: "Labor (Mason, Carpenters, etc.)",
        path: "construction-labor",
        description: "Skilled labor for all construction phases.",
        fullDescription: "We provide skilled and experienced labor for all construction needs, including masons for brickwork, carpenters for woodworking, painters for finishing, electricians for wiring, and plumbers for piping. Our team ensures high-quality craftsmanship.",
        image: "/images/workers.png",
        detailImage: "/images/workers.png",
        price: "Daily/Project Rate"
      },
      {
        name: "Supervision and Site Management",
        path: "site-management",
        description: "Expert supervision and efficient site management.",
        fullDescription: "Our project managers and supervisors ensure smooth operations, adherence to timelines, quality control, and efficient resource utilization on your construction site. We handle all coordination to keep your project on track.",
        image: "/images/sitemange.png",
        detailImage: "/images/sitemange.png",
        price: "Project Based"
      },
      {
        name: "Construction Materials",
        path: "construction-materials",
        description: "Provision of high-quality construction materials.",
        fullDescription: "We source and supply high-quality construction materials including cement, bricks, steel, sand, aggregates, and more. All materials meet industry standards for durability and performance.",
        image: "/images/metirials.png",
        detailImage: "/images/metirials.png",
        price: "Market Rate"
      },
      {
        name: "Turnkey Solutions",
        path: "turnkey-solutions",
        description: "Complete project management from plan to completion.",
        fullDescription: "Our turnkey solutions cover every aspect of your construction project, from initial planning and architectural design to final construction and handover. We manage the entire process, providing a hassle-free experience.",
        image: "/images/house.png",
        detailImage: "/images/house.png",
        price: "Custom Project Quote"
      },
      {
        name: "Interior Work & Renovation",
        path: "interior-renovation",
        description: "Optional services for interior work, renovation.",
        fullDescription: "Enhance the aesthetics and functionality of your space with our interior work and renovation services. This includes modular kitchens, false ceilings, painting, flooring, and custom furniture.",
        image: "/images/intirial.png",
        detailImage: "/images/intirial.png",
        price: "Custom Quote"
      },
      {
        name: "Real Estate Partnerships",
        path: "real-estate-partnerships",
        description: "Opportunities for real estate partnerships.",
        fullDescription: "We seek partnerships with real estate developers and investors for joint ventures in residential and commercial projects. Leverage our construction expertise for mutual growth.",
        image: "/images/landestim.png",
        detailImage: "/images/landestim.png",
        price: "Partnership Basis"
      },
    ],
    packersMovers: [
      {
        name: "Trained Packers",
        path: "trained-packers",
        description: "Our skilled packers handle your items carefully.",
        fullDescription: "Our team of professional packers is trained to handle all types of items, from delicate glassware to bulky furniture, ensuring everything is packed securely and efficiently for transit.",
        image: "/images/tirined.png",
        detailImage: "/images/tirined.png",
        price: "Hourly/Volume Based"
      },
      {
        name: "Transport Vehicles",
        path: "transport-vehicles",
        description: "A fleet of mini trucks, covered vans.",
        fullDescription: "We provide a range of well-maintained transport vehicles, including mini trucks for small moves and covered vans for larger consignments, ensuring safe and timely delivery.",
        image: "/images/vehical.png",
        detailImage: "/images/vehical.png",
        price: "Distance/Volume Based"
      },
      {
        name: "Insurance & Fragile Item Handling",
        path: "insurance-fragile",
        description: "Insurance and fragile item handling.",
        fullDescription: "We offer comprehensive transit insurance for your belongings. Special care and packing techniques are used for fragile and valuable items to prevent damage.",
        image: "/images/insurance.png",
        detailImage: "/images/insurance.png",
        price: "Varies by Value"
      },
      {
        name: "Packing Materials & Boxes",
        path: "packing-materials",
        description: "Packing materials and boxes.",
        fullDescription: "We supply high-quality, durable packing materials including various sizes of boxes, bubble wrap, packing tape, and protective covers to safeguard your items.",
        image: "/images/tools.png",
        detailImage: "/images/tools.png",
        price: "Per Item/Package"
      },
      {
        name: "Local & Interstate Delivery Permits",
        path: "delivery-permits",
        description: "Local and interstate delivery permits.",
        fullDescription: "We handle all necessary local and interstate delivery permits and documentation, ensuring a smooth and legal relocation process across state lines.",
        image: "/images/permit.png",
        detailImage: "/images/permit.png",
        price: "Included in Service"
      },
    ],
  };

  // --- ElectricalServices Page ---
  const ElectricalServices = () => {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">Electrical Services</h1>
        <p className="text-lg text-gray-700 text-center mb-12">
          We provide a wide range of reliable electrical services for your home and business.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allSubServices.electrical.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105">
              <img src={service.image} alt={service.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-blue-800 mb-2">{service.name}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button
                  onClick={() => navigate({ page: 'serviceDetail', category: 'electrical', serviceName: service.path })}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-300 font-semibold"
                >
                  Learn More & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // --- ConstructionServices Page ---
  const ConstructionServices = () => {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">Construction Services</h1>
        <p className="text-lg text-gray-700 text-center mb-12">
          From foundational work to finishing touches, we offer comprehensive construction solutions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allSubServices.construction.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105">
              <img src={service.image} alt={service.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-blue-800 mb-2">{service.name}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button
                  onClick={() => navigate({ page: 'serviceDetail', category: 'construction', serviceName: service.path })}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-300 font-semibold"
                >
                  Learn More & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // --- PackersMoversServices Page ---
  const PackersMoversServices = () => {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">Packers & Movers Services</h1>
        <p className="text-lg text-gray-700 text-center mb-12">
          Reliable and efficient packing and moving solutions for a stress-free relocation.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allSubServices.packersMovers.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105">
              <img src={service.image} alt={service.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="text-2xl font-bold text-blue-800 mb-2">{service.name}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <button
                  onClick={() => navigate({ page: 'serviceDetail', category: 'packersMovers', serviceName: service.path })}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-300 font-semibold"
                >
                  Learn More & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // --- ServiceDetailPage ---
  const ServiceDetailPage = ({ category, serviceName }) => {
    const serviceCategory = allSubServices[category];
    const service = serviceCategory ? serviceCategory.find(s => s.path === serviceName) : null;

    if (!service) {
      return (
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-4xl font-bold text-red-600 mb-4">Service Not Found</h1>
          <p className="text-lg text-gray-700">The service you are looking for does not exist.</p>
          <button
            onClick={() => navigate({ page: 'home' })}
            className="mt-8 bg-blue-800 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300 font-semibold"
          >
            Go to Home
          </button>
        </div>
      );
    }

    const handleBookingSubmit = (e) => {
      e.preventDefault();
      console.log(`Booking for ${service.name} submitted!`);
      // Here you would integrate with Firebase to save the booking
      // and potentially EmailJS to send a confirmation email.
      console.log("Booking functionality coming soon!");
    };

    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">{service.name}</h1>
        <div className="bg-white rounded-lg shadow-lg overflow-hidden p-6 md:p-8">
          <img src={service.detailImage || service.image} alt={service.name} className="w-full h-64 md:h-96 object-cover rounded-lg mb-6" />
          <p className="text-lg text-gray-700 mb-6">{service.fullDescription}</p>
          <p className="text-xl font-semibold text-blue-800 mb-6">Price: {service.price}</p>

          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 pb-2">Book This Service</h2>
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            <div>
              <label htmlFor="customerName" className="block text-left text-gray-700 font-bold mb-2">Your Name</label>
              <input type="text" id="customerName" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your full name" required />
            </div>
            <div>
              <label htmlFor="customerEmail" className="block text-left text-gray-700 font-bold mb-2">Your Email</label>
              <input type="email" id="customerEmail" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your email address" required />
            </div>
            <div>
              <label htmlFor="customerPhone" className="block text-left text-gray-700 font-bold mb-2">Phone Number</label>
              <input type="tel" id="customerPhone" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your phone number" required />
            </div>
            <div>
              <label htmlFor="preferredDate" className="block text-left text-gray-700 font-bold mb-2">Preferred Service Date</label>
              <input type="date" id="preferredDate" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label htmlFor="address" className="block text-left text-gray-700 font-bold mb-2">Service Address</label>
              <textarea id="address" rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter the service address" required></textarea>
            </div>
            <div>
              <label htmlFor="additionalNotes" className="block text-left text-gray-700 font-bold mb-2">Additional Notes (Optional)</label>
              <textarea id="additionalNotes" rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Any specific requirements or details"></textarea>
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-md hover:bg-indigo-700 transition duration-300 font-semibold w-full">
              Book Service Now
            </button>
          </form>
        </div>
      </div>
    );
  };


  // Render the appropriate component based on the current route
  const renderPage = () => {
    switch (currentRoute.page) {
      case 'home':
        return <Home />;
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      case 'quote':
        return <GetQuote />;
      case 'auth':
        return <Auth />;
      case 'admin':
        return <AdminDashboard />;
      case 'services':
        // Render specific service page based on category
        switch (currentRoute.category) {
          case 'electrical':
            return <ElectricalServices />;
          case 'construction':
            return <ConstructionServices />;
          case 'packersMovers':
            return <PackersMoversServices />;
          default:
            return (
              <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-4xl font-bold text-red-600 mb-4">Service Category Not Found</h1>
                <p className="text-lg text-gray-700">Please select a valid service category.</p>
                <button
                  onClick={() => navigate({ page: 'home' })}
                  className="mt-8 bg-blue-800 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300 font-semibold"
                >
                  Go to Home
                </button>
              </div>
            );
        }
      case 'serviceDetail':
        return <ServiceDetailPage category={currentRoute.category} serviceName={currentRoute.serviceName} />;
      default:
        // Fallback for unknown routes
        return (
          <div className="container mx-auto px-4 py-8 text-center">
            <h1 className="text-4xl font-bold text-red-600 mb-4">404 - Page Not Found</h1>
            <p className="text-lg text-gray-700">The page you are looking for does not exist.</p>
            <button
              onClick={() => navigate({ page: 'home' })}
              className="mt-8 bg-blue-800 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Go to Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Tailwind CSS CDN and custom styles */}
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        {`
          @tailwind base;
          @tailwind components;
          @tailwind utilities;

          body {
            font-family: 'Inter', sans-serif;
          }
        `}
      </style>
      <Navbar />
      <main className="flex-grow">
        {renderPage()}
      </main>
      {/* Optional: Add a Footer component here later */}
    </div>
  );
}

export default App;
