import { useState } from 'react';

// Color Palette (Fresh and Friendly: Cyan, Orange, Gray)
const COLORS = {
  primary: 'bg-cyan-600',       // Main color (Teal/Cyan)
  secondary: 'bg-white',        // Background of Header/Cards
  accent: 'text-orange-500',    // Accent color (Orange)
  textLight: 'text-white',
  textDark: 'text-gray-800',
  buttonHover: 'hover:bg-cyan-700',
  shadowColor: 'shadow-cyan-200/50', // New custom shadow
};

// Component: Introduce Section (Home)
const IntroduceSection = ({ COLORS }) => (
  <section 
    className={`min-h-[75vh] flex items-center justify-center p-8`}
    style={{ 
      // ปรับสี Gradient ให้เข้ากับโทนสีใหม่ (Cyan/Teal)
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(https://placehold.co/1200x800/1F2937/FFFFFF?text=Modern+Abstract+Background)', 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
    }}
  >
    <div className="text-center max-w-5xl bg-gray-900/80 p-12 rounded-2xl shadow-2xl backdrop-blur-sm border-4 border-cyan-500/50">
      
      <p className={`text-xl sm:text-2xl mb-10 max-w-3xl mx-auto ${COLORS.textLight} opacity-90`}>
        ผู้ให้บริการพัฒนาเว็บไซต์และโซลูชันดิจิทัลครบวงจร
      </p>
      
      <button
        // ใช้สี primary และ hover ใหม่
        className={`inline-block ${COLORS.primary} ${COLORS.textLight} font-bold py-4 px-10 rounded-lg text-xl shadow-lg ${COLORS.buttonHover} transition duration-300 transform hover:scale-105 ring-4 ring-white/50`}
        onClick={() => console.log("Welcome to Home Page!")}
      >
        สำรวจตอนนี้
      </button>
    </div>
  </section>
);


// Component: Contact Form Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState(null); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
      ส่งข้อมูลสำเร็จ!
      ชื่อ: ${formData.name || 'ไม่ได้ระบุ'}
      อีเมล: ${formData.email || 'ไม่ได้ระบุ'}
      ข้อความ: ${formData.message || 'ไม่ได้ระบุ'}
    `;

    setStatusMessage(message);

    setTimeout(() => {
      setStatusMessage(null);
    }, 5000); 

    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-20 min-h-[75vh] bg-gray-50 text-gray-800 border-t border-cyan-200 flex items-center justify-center" aria-label="Contact Section">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-cyan-600">
          ✉️ ติดต่อเรา (Contact)
        </h2>

        {/* Custom UI for the "Alert" */}
        {statusMessage && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-lg shadow-md">
            <p className="font-bold mb-2">การส่งข้อมูลสำเร็จ!</p>
            <pre className="whitespace-pre-wrap text-sm">{statusMessage}</pre>
          </div>
        )}

        <form 
          onSubmit={handleSubmit} 
          // เปลี่ยนเงาสี Indigo เป็น Cyan และเปลี่ยนสี Border-t เป็น Cyan-600
          className="bg-white p-8 rounded-xl shadow-2xl shadow-cyan-200/50 border-t-8 border-cyan-600"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-lg font-semibold block text-gray-700">
                ชื่อ-นามสกุล
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                // เปลี่ยน focus:ring-indigo เป็น focus:ring-cyan
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 transition duration-150"
                placeholder="ชื่อของคุณ"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-lg font-semibold block text-gray-700">
                อีเมล
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                // เปลี่ยน focus:ring-indigo เป็น focus:ring-cyan
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 transition duration-150"
                placeholder="email@example.com"
              />
            </div>
          </div>
          <div className="space-y-2 mb-8">
            <label htmlFor="message" className="text-lg font-semibold block text-gray-700">
              ข้อความ/คำถาม
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              // เปลี่ยน focus:ring-indigo เป็น focus:ring-cyan
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 transition duration-150 resize-none"
              placeholder="พิมพ์ข้อความของคุณที่นี่..."
            ></textarea>
          </div>
          <button
            type="submit"
            // ใช้สี primary และ hover ใหม่
            className={`w-full ${COLORS.primary} ${COLORS.textLight} font-bold py-3 px-6 rounded-lg text-lg shadow-xl ${COLORS.buttonHover} transition duration-300 transform hover:scale-[1.02] ring-2 ring-cyan-300`}
          >
            ส่งข้อความ (Submit)
          </button>
        </form>
      </div>
    </section>
  );
};

// Component: About Section
const AboutSection = () => {
  return (
    <section className="py-20 min-h-[75vh] bg-white text-gray-800 border-t border-cyan-200 flex items-center justify-center" aria-label="About Section">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-cyan-600">
          ℹ️ เกี่ยวกับเรา (About)
        </h2>
        <div 
          // เปลี่ยนเงาสี Indigo เป็น Cyan และเปลี่ยนสี Border-l เป็น Cyan-600
          className="flex flex-col md:flex-row items-center gap-10 bg-gray-50 p-8 rounded-xl shadow-2xl hover:shadow-cyan-300/50 transition duration-300 transform hover:scale-[1.01] border-l-8 border-cyan-600"
        >
          <div className="md:w-1/2">
            <p className="text-lg mb-4 leading-relaxed text-gray-700">
              เราคือทีมบริษัทซอฟต์แวร์ ผู้ให้บริการออกแบบและพัฒนาระบบงานดิจิทัล ตั้งแต่ การออกแบบจัดทำเว็บไซต์ รับทำเว็บไซต์ สำหรับธุรกิจ หน่วยงานต่างๆ ที่มีความต้องการเพิ่มศักยภาพภายใน ตลอดจนการออกแบบ รับเขียนโปรแกรมบริหารงาน เพื่อใช้ในการบริหารธุรกิจ เช่น ระบบบริหารการขาย การวิเคราะห์ตลาด การบริหารงานของแผนกต่างๆ การควบคุมการดำเนินงานตามระบบที่มีอยู่เดิม เป็นต้น
            </p>
            <p className="text-lg leading-relaxed border-l-4 border-cyan-500 pl-4 italic bg-white p-3 rounded-lg shadow-sm text-gray-600">
              "Clarity. Innovation. Results."
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
                src="https://placehold.co/400x250/06B6D4/FFFFFF?text=Digital+Office+Illustration" // เปลี่ยนสี Placeholder
                alt="ภาพประกอบสำนักงานทันสมัย" 
                className="w-full h-auto rounded-lg shadow-xl"
                onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x250/06B6D4/FFFFFF?text=Image+Loading+Failed" }} 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// Component: Services Section
const ServicesSection = () => {
  const services = [
    { title: "Digital Strategy & Consulting", description: "ให้คำปรึกษาเชิงลึกด้านกลยุทธ์ดิจิทัลเพื่อเพิ่มขีดความสามารถในการแข่งขันทางธุรกิจ" },
    { title: "Software Development", description: "พัฒนาซอฟต์แวร์และแอปพลิเคชันที่ปรับแต่งตามความต้องการเฉพาะขององค์กรคุณ" },
    { title: "UI/UX Design", description: "ออกแบบส่วนติดต่อผู้ใช้และประสบการณ์ผู้ใช้ที่เรียบง่าย สวยงาม และใช้งานง่าย" },
  ];

  return (
    <section className="py-20 min-h-[75vh] bg-gray-100 text-gray-800 border-t border-cyan-200 flex items-center justify-center" aria-label="Services Section">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-cyan-600">
          💻 บริการของเรา (Services)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              // เปลี่ยนเงาสี Indigo เป็น Cyan และเปลี่ยนสี Border-t เป็น Cyan-600
              className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl hover:shadow-cyan-300/40 transition duration-300 transform hover:-translate-y-1 border-t-8 border-cyan-600"
            >
              {/* ใช้สี Accent ใหม่ (Orange) สำหรับไอคอน */}
              <div className="text-3xl mb-4 text-orange-500">💡</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-700">{service.title}</h3>
              <p className="text-gray-600 text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// Main App Component
function App() {
  // State to track the active section (for conditional rendering)
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'home', title: 'หน้าแรก' },
    { id: 'about', title: 'เกี่ยวกับเรา' },
    { id: 'services', title: 'บริการ' },
    { id: 'contact', title: 'ติดต่อ' },
  ];

  // URL for the image logo
  const logoImageSrc = "https://placehold.co/40x40/06B6D4/FFFFFF?text=D+LOGO"; 

  // Function to render the correct component based on activeSection state
  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <IntroduceSection COLORS={COLORS} />;
      case 'about':
        return <AboutSection />;
      case 'services':
        return <ServicesSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <IntroduceSection COLORS={COLORS} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      
      {/* 1. Header and Navigation */}
      <header className={`sticky top-0 z-50 ${COLORS.secondary} shadow-md`}>
        <div className="container mx-auto max-w-7xl px-4 py-4 flex justify-between items-center">
          
          {/* Logo / Site Title Area */}
          <div className="flex items-center space-x-2">
            <img 
              src={logoImageSrc} 
              alt="Website Logo" 
              className="h-10 w-10 object-contain rounded-full border-2 border-cyan-400"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/40x40/06B6D4/FFFFFF?text=ERR" }}
            /> 
            <div className={`text-3xl font-extrabold ${COLORS.textDark} tracking-widest`}>
              {/* เปลี่ยนสี 'MODERN' เป็นสี Cyan-600 */}
              <span className="text-cyan-600">MODERN</span> DIGITAL
            </div>
          </div>
          
          {/* Navigation Links - Use Button and onClick to change State */}
          <nav className="hidden sm:flex space-x-2 md:space-x-6">
             {sections.map((section) => (
                <button 
                    key={section.id} 
                    onClick={() => setActiveSection(section.id)} 
                    className={`py-2 px-3 md:px-4 rounded-lg font-medium transition duration-300 
                        ${COLORS.textDark} hover:bg-gray-100
                        ${activeSection === section.id ? COLORS.primary + ' ' + COLORS.textLight : 'bg-transparent'}
                    `}
                >
                    {section.title}
                </button>
             ))}
          </nav>
          
        </div>
      </header>

      {/* 2. Main Content (Conditional Rendering) */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer (Dark but friendly) */}
      <footer className={`bg-gray-700 text-gray-300 text-center p-6 text-sm`}>
        &copy; {new Date().getFullYear()} Modern Digital Gateway | All Rights Reserved
      </footer>
    </div>
  );
}

export default App;