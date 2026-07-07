import { useState, useRef } from 'react';
import { personal } from '../data/personal';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'AI & Automation',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getMessageBody = () => {
    return `Hi Naveen,

My name is ${formData.name} (${formData.email}).
I'm interested in your services for: ${formData.service}

Message:
${formData.message}`;
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(getMessageBody());
    window.open(`https://wa.me/91${personal.phone}?text=${text}`, '_blank');
  };

  const handleEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Freelance Inquiry: ${formData.service}`);
    const body = encodeURIComponent(getMessageBody());
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`);
  };

  return (
    <section id="contact" className="py-section-padding-v px-8 bg-background relative overflow-hidden">
      <div className="max-w-container-max-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-headline-md text-display-lg-mobile md:text-display-lg text-primary mb-6 leading-tight">
            Let's Build Something Together.
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-12 max-w-md">
            Currently open for freelance opportunities and collaborations. Fill out the form to discuss your project.
          </p>

          <div className="bg-white p-8 border border-primary/10 shadow-sm">
            <div className="mb-8">
              <h4 className="font-label-caps text-label-caps text-secondary uppercase mb-2 tracking-wider">Email</h4>
              <a href={`mailto:${personal.email}`} className="font-body-lg text-primary hover:underline">{personal.email}</a>
            </div>
            <div className="mb-8">
              <h4 className="font-label-caps text-label-caps text-secondary uppercase mb-2 tracking-wider">Phone / WhatsApp</h4>
              <a href={`tel:${personal.phone}`} className="font-body-lg text-primary hover:underline">{personal.phone}</a>
            </div>
            <div>
              <h4 className="font-label-caps text-label-caps text-secondary uppercase mb-4 tracking-wider">Social</h4>
              <div className="flex flex-col gap-3">
                <a href={`https://${personal.github}`} target="_blank" rel="noopener noreferrer" className="font-body-md text-primary flex items-center gap-2 hover:translate-x-1 transition-transform">
                  <span className="material-symbols-outlined text-sm">open_in_new</span> GitHub
                </a>
                <a href={`https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="font-body-md text-primary flex items-center gap-2 hover:translate-x-1 transition-transform">
                  <span className="material-symbols-outlined text-sm">open_in_new</span> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white p-8 md:p-12 border border-primary/10 shadow-sm"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className="flex flex-col gap-6">
            <div>
              <label className="font-label-caps text-label-caps text-primary uppercase block mb-2">Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name}
                onChange={handleChange}
                className="w-full border-b border-primary/20 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors font-body-md"
                placeholder="John Doe"
                required
              />
            </div>
            
            <div>
              <label className="font-label-caps text-label-caps text-primary uppercase block mb-2">Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-primary/20 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors font-body-md"
                placeholder="john@example.com"
                required
              />
            </div>

            <div>
              <label className="font-label-caps text-label-caps text-primary uppercase block mb-2">Service Needed</label>
              <select 
                name="service" 
                value={formData.service}
                onChange={handleChange}
                className="w-full border-b border-primary/20 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors font-body-md appearance-none"
              >
                <option value="AI & Automation">AI & Automation</option>
                <option value="Full Stack Web">Full Stack Web</option>
                <option value="Computer Vision">Computer Vision</option>
                <option value="Android Development">Android Development</option>
                <option value="Data Analytics">Data Analytics</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="font-label-caps text-label-caps text-primary uppercase block mb-2">Message</label>
              <textarea 
                name="message" 
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full border-b border-primary/20 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors font-body-md resize-none"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button 
                onClick={handleEmail}
                className="flex-1 inline-flex justify-center items-center gap-2 bg-primary text-on-primary px-6 py-4 font-label-caps text-label-caps uppercase hover:opacity-80 transition-all duration-300 shadow-md group"
              >
                <span className="material-symbols-outlined text-sm">mail</span>
                Send Email
              </button>
              
              <button 
                onClick={handleWhatsApp}
                className="flex-1 inline-flex justify-center items-center gap-2 bg-[#25D366] text-white px-6 py-4 font-label-caps text-label-caps uppercase hover:opacity-80 transition-all duration-300 shadow-md group"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 0C5.385 0 0 5.383 0 12.03c0 2.115.548 4.184 1.594 6.007L.008 24l6.108-1.603a11.967 11.967 0 005.915 1.564c6.645 0 12.029-5.383 12.029-12.03C24.06 5.384 18.676 0 12.031 0zm0 21.989c-1.803 0-3.565-.484-5.111-1.401l-.367-.217-3.799.996.996-3.799-.217-.367c-1.026-1.724-1.567-3.714-1.567-5.753 0-5.568 4.531-10.1 10.104-10.1 5.57 0 10.105 4.531 10.105 10.105 0 5.568-4.531 10.1-10.104 10.1zm5.545-7.556c-.304-.152-1.799-.887-2.076-.989-.277-.101-.479-.152-.681.152-.202.304-.783.989-.959 1.192-.177.202-.354.227-.658.076-2.001-1.002-3.39-2.227-4.322-4.102-.123-.245.119-.235.418-.831.076-.152.038-.277-.019-.38-.057-.101-.681-1.642-.933-2.249-.245-.591-.494-.511-.681-.52-.177-.008-.38-.01-.582-.01-.202 0-.532.076-.811.38-.278.304-1.064 1.039-1.064 2.534 0 1.495 1.089 2.94 1.241 3.143.152.202 2.143 3.271 5.187 4.582 2.051.884 2.846.953 3.963.805 1.272-.168 2.766-1.131 3.154-2.227.388-1.096.388-2.038.272-2.235-.116-.196-.418-.302-.722-.454z"/></svg>
                WhatsApp
              </button>
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
