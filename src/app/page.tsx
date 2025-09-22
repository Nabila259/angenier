 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@writinghub.com" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-purple-700 to-pink-600 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Creative Writing Hub ✍️</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-100">
          Words that inspire, stories that move, and ideas that change the world. Discover the art of writing with us.
        </p>
        <a
          href="#services"
          className="bg-white text-purple-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Explore My Work
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Writing Services</h2>
          <p className="text-gray-600 mb-12">Professional writing solutions tailored for you.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📖 Creative Writing</h3>
              <p>Poetry, stories, and inspiring content for every occasion.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📰 Articles & Blogs</h3>
              <p>Engaging blog posts and articles to reach your audience.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📑 Copywriting</h3>
              <p>Catchy, impactful writing for brands and businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio / Sample Writing */}
      <section id="portfolio" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">My Writing Samples</h2>
          <p className="text-gray-600 mb-12">Some highlights from my writing journey.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🌟 The Power of Words</h3>
              <p className="text-gray-600">An essay exploring how language shapes our lives.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🌍 Traveling Beyond Borders</h3>
              <p className="text-gray-600">A travel blog capturing cultural beauty worldwide.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">❤️ Letters of Hope</h3>
              <p className="text-gray-600">A poetry collection to heal, inspire, and connect.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            I'm a passionate writer who believes in the power of storytelling. Whether it’s blogs, poetry, or copywriting,
            I bring creativity and professionalism together.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              ✍️ <h3 className="font-semibold mt-2">Creative Mindset</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🎯 <h3 className="font-semibold mt-2">Goal-Oriented</h3>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow-md w-64">
              🌐 <h3 className="font-semibold mt-2">Global Perspective</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
          <p className="text-gray-600 mb-8">Have a project in mind? Let’s connect!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@writinghub.com" className="text-purple-700">info@writinghub.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-purple-700">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-purple-700 text-white py-3 px-6 rounded-full hover:bg-purple-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Writing Hub. All rights reserved.</p>
        <p>📧 info@writinghub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
