import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { contactContent } from '../config';
import emailjs from '@emailjs/browser';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend validation
    let valid = true;
    const newErrors = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
      valid = false;
    }
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.';
      valid = false;
    }
    // Phone validation (10 digit number)
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
      valid = false;
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
      valid = false;
    }
    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
      valid = false;
    }
    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
      valid = false;
    }

    setErrors(newErrors);
    if (!valid) return;

    setStatus({ type: 'loading', message: 'Sending...' });

    try {
      // EmailJS configuration from environment variables
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

      // Send email using EmailJS with template variables matching the template
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          time: formData.phone, // Map phone to 'time' as per template
          message: formData.message,
          title: formData.subject,
          email: formData.email,
        },
        publicKey,
      );

      if (result.status === 200) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! We will get back to you soon.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
      } else {
        setStatus({
          type: 'error',
          message: 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus({
        type: 'error',
        message:
          'Failed to send message. Please check your configuration and try again.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 overflow-hidden px-4 md:px-12 lg:px-24"
    >
      {/* Background Shapes */}
      <div className="absolute bottom-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
        <img
          src="/images/world.webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute top-20 left-0 w-64 h-64 opacity-10 pointer-events-none">
        <img
          src="/images/shape-15.webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] opacity-5 pointer-events-none">
        <img
          src="/images/shape-1(1).webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-5 pointer-events-none">
        <img
          src="/images/shape-14.webp"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-2 bg-accent-blue/10 rounded-full mb-4">
              <span className="text-accent-blue font-semibold text-sm tracking-wider">
                {contactContent.badge}
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-primary-navy mb-8 leading-tight">
              {contactContent.title}
            </h2>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center text-accent-blue flex-shrink-0">
                  <FaPhone className="text-xl" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    {contactContent.info.phone.label}
                  </p>
                  <a
                    href={contactContent.info.phone.href}
                    className="text-2xl font-bold text-primary-navy hover:text-accent-blue transition-colors"
                  >
                    {contactContent.info.phone.value}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center text-accent-blue flex-shrink-0">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    {contactContent.info.address.label}
                  </p>
                  <a
                    href={contactContent.info.address.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-bold text-primary-navy hover:text-accent-blue transition-colors"
                  >
                    {contactContent.info.address.value}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center text-accent-blue flex-shrink-0">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    {contactContent.info.email.label}
                  </p>
                  <a
                    href={contactContent.info.email.href}
                    className="text-xl font-bold text-primary-navy hover:text-accent-blue transition-colors"
                  >
                    {contactContent.info.email.value}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h3 className="text-2xl font-bold text-primary-navy mb-6">
              {contactContent.form.title}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col w-full">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={contactContent.form.fields.name.placeholder}
                    className={`w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20 transition-all ${errors.name ? 'border-red-500' : ''}`}
                  />
                  {errors.name && (
                    <span className="text-red-500 text-xs mt-1">
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className="flex flex-col w-full">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={contactContent.form.fields.email.placeholder}
                    className={`w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20 transition-all ${errors.email ? 'border-red-500' : ''}`}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-xs mt-1">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col w-full">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder={contactContent.form.fields.phone.placeholder}
                    className={`w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20 transition-all ${errors.phone ? 'border-red-500' : ''}`}
                  />
                  {errors.phone && (
                    <span className="text-red-500 text-xs mt-1">
                      {errors.phone}
                    </span>
                  )}
                </div>
                <div className="flex flex-col w-full">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder={contactContent.form.fields.subject.placeholder}
                    className={`w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20 transition-all ${errors.subject ? 'border-red-500' : ''}`}
                  />
                  {errors.subject && (
                    <span className="text-red-500 text-xs mt-1">
                      {errors.subject}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col w-full">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder={contactContent.form.fields.message.placeholder}
                  rows={6}
                  className={`w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/20 transition-all resize-none ${errors.message ? 'border-red-500' : ''}`}
                />
                {errors.message && (
                  <span className="text-red-500 text-xs mt-1">
                    {errors.message}
                  </span>
                )}
              </div>

              {status.message && (
                <div
                  className={`p-4 rounded-lg ${
                    status.type === 'success'
                      ? 'bg-green-100 text-green-800'
                      : status.type === 'error'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status.type === 'loading'}
                className="w-full md:w-auto px-8 py-4 bg-accent-blue text-white font-semibold rounded-lg hover:bg-accent-blue/90 transition-colors shadow-lg shadow-accent-blue/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status.type === 'loading'
                  ? 'Sending...'
                  : contactContent.form.submitButton}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
