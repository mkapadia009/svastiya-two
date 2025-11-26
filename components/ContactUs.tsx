import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  submit?: string;
}

export const ContactUs: React.FC = () => {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Cast motion.div to any to handle potential type definition mismatches
  const MotionDiv = motion.div as any;

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    // Name Validation
    if (!formState.name.trim()) {
      newErrors.name = 'Full name is required';
      isValid = false;
    } else if (formState.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formState.email.trim()) {
      newErrors.email = 'Email address is required';
      isValid = false;
    } else if (!emailRegex.test(formState.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Phone Validation (Optional but checked if entered)
    // Allows formats like: 9876543210, +91 9876543210, 987-654-3210
    const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
    if (formState.phone && !phoneRegex.test(formState.phone.replace(/[- ]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
      isValid = false;
    }

    // Subject Validation
    if (!formState.subject) {
      newErrors.subject = 'Please select a subject';
      isValid = false;
    }

    // Message Validation
    if (!formState.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (formState.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched to show errors
    const allTouched = Object.keys(formState).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    if (validateForm()) {
      setIsSending(true);

      // --- EMAILJS CONFIGURATION ---
      const serviceId = 'service_gnbwqmr'; 
      const templateId = 'template_c6kms39';
      const publicKey = 'MSf_ZhW_vYKe2iSSY'; 

      // These keys must match the variables {{value}} in your EmailJS template
      const templateParams = {
        from_name: formState.name,
        from_email: formState.email,
        phone: formState.phone,
        subject: formState.subject,
        message: formState.message,
      };

      emailjs.send(serviceId, templateId, templateParams, publicKey)
        .then((response) => {
          console.log('SUCCESS!', response.status, response.text);
          setIsSubmitted(true);
          setFormState({ name: '', email: '', phone: '', subject: '', message: '' });
          setTouched({});
          setErrors({});
        })
        .catch((err) => {
          console.error('FAILED...', err);
          setErrors(prev => ({ ...prev, submit: 'Failed to send message. Please try again later.' }));
        })
        .finally(() => {
          setIsSending(false);
        });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing if field was previously touched
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateForm();
  };

  const getInputClass = (fieldName: keyof FormErrors) => {
    const baseClass = "w-full bg-background border rounded-lg px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none transition-colors";
    if (touched[fieldName] && errors[fieldName]) {
      return `${baseClass} border-red-500 focus:border-red-500 bg-red-500/5`;
    }
    return `${baseClass} border-border/20 dark:border-white/10 focus:border-primary`;
  };

  return (
    <div className="bg-background min-h-screen pt-20 transition-colors duration-300">
      {/* Header Section */}
      <section className="relative py-16 md:py-20 px-4 bg-accent/20 border-b border-border/10 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-text-primary mb-6">
            Get in <span className="text-primary font-bold">Touch</span>
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about our investment services? We're here to help you navigate your financial journey.
            </p>
        </div>
      </section>

      <section id="contact-form" className="py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                {/* Contact Info */}
                <div className="space-y-8 md:space-y-12 order-2 lg:order-1">
                    <div>
                        <h2 className="text-2xl font-light text-text-primary mb-6">Contact Information</h2>
                        <div className="space-y-8">
                             <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-text-primary font-medium mb-1">Our Office</h3>
                                    <p className="text-text-secondary leading-relaxed">
                                        123 Financial District, Tower B<br />
                                        Mumbai, Maharashtra 400051<br />
                                        India
                                    </p>
                                </div>
                             </div>

                             <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-text-primary font-medium mb-1">Email Us</h3>
                                    <p className="text-text-secondary">contact@svastiya.com</p>
                                    <p className="text-text-secondary">support@svastiya.com</p>
                                </div>
                             </div>

                             <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-text-primary font-medium mb-1">Call Us</h3>
                                    <p className="text-text-secondary">+91 98202 25970</p>
                                    <p className="text-text-muted text-sm mt-1">Mon - Fri, 9:00 AM - 6:00 PM</p>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-accent rounded-2xl p-6 md:p-8 border border-border/10 dark:border-white/5 shadow-xl order-1 lg:order-2">
                    <h2 className="text-2xl font-light text-text-primary mb-8">Send us a Message</h2>
                    
                    {isSubmitted ? (
                        <MotionDiv 
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                            className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                        >
                            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-8 h-8 text-green-500" />
                            </div>
                            <h3 className="text-2xl text-text-primary font-medium">Message Sent!</h3>
                            <p className="text-text-secondary max-w-xs">
                                Thank you for contacting us. We will get back to you shortly.
                            </p>
                            <button 
                                onClick={() => {
                                    setIsSubmitted(false);
                                    setFormState({ name: '', email: '', phone: '', subject: '', message: '' });
                                    setTouched({});
                                }}
                                className="mt-6 text-primary hover:text-text-primary transition-colors font-medium"
                            >
                                Send another message
                            </button>
                        </MotionDiv>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm text-text-secondary">Full Name <span className="text-primary">*</span></label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={getInputClass('name')}
                                        placeholder="John Doe"
                                    />
                                    {touched.name && errors.name && (
                                        <div className="flex items-center gap-1.5 text-red-500 text-xs mt-1">
                                            <AlertCircle size={12} />
                                            <span>{errors.name}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm text-text-secondary">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formState.phone}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={getInputClass('phone')}
                                        placeholder="+91 98765 43210"
                                    />
                                    {touched.phone && errors.phone && (
                                        <div className="flex items-center gap-1.5 text-red-500 text-xs mt-1">
                                            <AlertCircle size={12} />
                                            <span>{errors.phone}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm text-text-secondary">Email Address <span className="text-primary">*</span></label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={getInputClass('email')}
                                    placeholder="john@example.com"
                                />
                                {touched.email && errors.email && (
                                    <div className="flex items-center gap-1.5 text-red-500 text-xs mt-1">
                                        <AlertCircle size={12} />
                                        <span>{errors.email}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm text-text-secondary">Subject <span className="text-primary">*</span></label>
                                <div className="relative">
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formState.subject}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={`${getInputClass('subject')} appearance-none`}
                                    >
                                        <option value="" disabled>Select a topic</option>
                                        <option value="investment">Investment Advisory</option>
                                        <option value="corporate">Corporate Services</option>
                                        <option value="partnership">Partnership Opportunities</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-text-secondary">
                                        <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                                        </svg>
                                    </div>
                                </div>
                                {touched.subject && errors.subject && (
                                    <div className="flex items-center gap-1.5 text-red-500 text-xs mt-1">
                                        <AlertCircle size={12} />
                                        <span>{errors.subject}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm text-text-secondary">Message <span className="text-primary">*</span></label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    value={formState.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`${getInputClass('message')} resize-none`}
                                    placeholder="How can we help you?"
                                ></textarea>
                                {touched.message && errors.message && (
                                    <div className="flex items-center gap-1.5 text-red-500 text-xs mt-1">
                                        <AlertCircle size={12} />
                                        <span>{errors.message}</span>
                                    </div>
                                )}
                            </div>

                            {errors.submit && (
                                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
                                    <AlertCircle size={16} />
                                    {errors.submit}
                                </div>
                            )}

                            <button 
                                type="submit"
                                disabled={isSending}
                                className="w-full bg-primary hover:bg-primary/90 text-background dark:text-accent font-bold py-4 px-6 rounded-lg transition-all hover:-translate-y-1 shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {isSending ? (
                                    <>Sending <Loader2 size={18} className="animate-spin" /></>
                                ) : (
                                    <>Send Message <Send size={18} /></>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};