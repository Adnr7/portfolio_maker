import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema } from '../../utils/validation';
import toast from 'react-hot-toast';
import './ContactForm.css';

export default function ContactForm({ portfolioOwner }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(contactFormSchema)
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Simulate sending email - in production, call your backend API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Store message in localStorage for demo
    const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
    messages.push({
      id: `msg-${Date.now()}`,
      ...data,
      to: portfolioOwner,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('contact_messages', JSON.stringify(messages));
    
    setIsSubmitting(false);
    toast.success('Message sent successfully!');
    reset();
  };

  return (
    <div className="contact-form-container">
      <h2>Get In Touch</h2>
      <p className="contact-subtitle">Have a question or want to work together?</p>

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              {...register('name')}
              placeholder="Your name"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              {...register('email')}
              placeholder="your@email.com"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            {...register('subject')}
            placeholder="What's this about?"
            className={errors.subject ? 'error' : ''}
          />
          {errors.subject && <span className="error-message">{errors.subject.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            {...register('message')}
            placeholder="Your message..."
            rows={6}
            className={errors.message ? 'error' : ''}
          />
          {errors.message && <span className="error-message">{errors.message.message}</span>}
        </div>

        <button type="submit" className="submit-button" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
