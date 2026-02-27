import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resumeSchema } from '../../utils/validation';
import toast from 'react-hot-toast';
import './Resume.css';

export default function Resume({ initialData, onSave }) {
  const [isEditing, setIsEditing] = useState(!initialData);
  
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(resumeSchema),
    defaultValues: initialData || {
      experience: [{ company: '', position: '', startDate: '', endDate: '', current: false, description: '' }],
      education: [{ institution: '', degree: '', field: '', year: '' }],
      skills: []
    }
  });

  const { fields: experienceFields, append: appendExperience, remove: removeExperience } = useFieldArray({
    control,
    name: 'experience'
  });

  const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({
    control,
    name: 'education'
  });

  const onSubmit = (data) => {
    onSave(data);
    setIsEditing(false);
    toast.success('Resume saved successfully!');
  };

  const downloadPDF = () => {
    toast.success('PDF download feature - integrate with jsPDF or similar library');
  };

  if (!isEditing && initialData) {
    return (
      <div className="resume-view">
        <div className="resume-header">
          <h1>{initialData.fullName}</h1>
          <p className="resume-title">{initialData.title}</p>
          <div className="resume-contact">
            <span>{initialData.email}</span>
            {initialData.phone && <span>{initialData.phone}</span>}
            {initialData.location && <span>{initialData.location}</span>}
          </div>
        </div>

        {initialData.summary && (
          <section className="resume-section">
            <h2>Summary</h2>
            <p>{initialData.summary}</p>
          </section>
        )}

        {initialData.experience?.length > 0 && (
          <section className="resume-section">
            <h2>Experience</h2>
            {initialData.experience.map((exp, idx) => (
              <div key={idx} className="resume-item">
                <div className="resume-item-header">
                  <h3>{exp.position}</h3>
                  <span className="resume-date">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="resume-company">{exp.company}</p>
                <p className="resume-description">{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {initialData.education?.length > 0 && (
          <section className="resume-section">
            <h2>Education</h2>
            {initialData.education.map((edu, idx) => (
              <div key={idx} className="resume-item">
                <div className="resume-item-header">
                  <h3>{edu.degree} in {edu.field}</h3>
                  <span className="resume-date">{edu.year}</span>
                </div>
                <p className="resume-company">{edu.institution}</p>
              </div>
            ))}
          </section>
        )}

        {initialData.skills?.length > 0 && (
          <section className="resume-section">
            <h2>Skills</h2>
            <div className="skills-list">
              {initialData.skills.map((skill, idx) => (
                <span key={idx} className="skill-tag">{skill}</span>
              ))}
            </div>
          </section>
        )}

        <div className="resume-actions">
          <button onClick={() => setIsEditing(true)} className="btn-secondary">Edit</button>
          <button onClick={downloadPDF} className="btn-primary">Download PDF</button>
        </div>
      </div>
    );
  }

  return (
    <div className="resume-editor">
      <h2>Edit Resume</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="resume-form">
        <div className="form-section">
          <h3>Personal Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input {...register('fullName')} />
              {errors.fullName && <span className="error-message">{errors.fullName.message}</span>}
            </div>
            <div className="form-group">
              <label>Professional Title</label>
              <input {...register('title')} />
              {errors.title && <span className="error-message">{errors.title.message}</span>}
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" {...register('email')} />
              {errors.email && <span className="error-message">{errors.email.message}</span>}
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input {...register('phone')} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input {...register('location')} />
            </div>
          </div>
          <div className="form-group">
            <label>Summary</label>
            <textarea {...register('summary')} rows={4} />
          </div>
        </div>

        <div className="form-section">
          <div className="section-header">
            <h3>Experience</h3>
            <button type="button" onClick={() => appendExperience({ company: '', position: '', startDate: '', endDate: '', current: false, description: '' })} className="btn-add">
              + Add
            </button>
          </div>
          {experienceFields.map((field, index) => (
            <div key={field.id} className="array-item">
              <div className="form-grid">
                <div className="form-group">
                  <label>Company</label>
                  <input {...register(`experience.${index}.company`)} />
                </div>
                <div className="form-group">
                  <label>Position</label>
                  <input {...register(`experience.${index}.position`)} />
                </div>
                <div className="form-group">
                  <label>Start Date</label>
                  <input type="month" {...register(`experience.${index}.startDate`)} />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input type="month" {...register(`experience.${index}.endDate`)} disabled={register(`experience.${index}.current`).value} />
                </div>
              </div>
              <div className="form-group">
                <label>
                  <input type="checkbox" {...register(`experience.${index}.current`)} />
                  Currently working here
                </label>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea {...register(`experience.${index}.description`)} rows={3} />
              </div>
              <button type="button" onClick={() => removeExperience(index)} className="btn-remove">Remove</button>
            </div>
          ))}
        </div>

        <div className="form-section">
          <div className="section-header">
            <h3>Education</h3>
            <button type="button" onClick={() => appendEducation({ institution: '', degree: '', field: '', year: '' })} className="btn-add">
              + Add
            </button>
          </div>
          {educationFields.map((field, index) => (
            <div key={field.id} className="array-item">
              <div className="form-grid">
                <div className="form-group">
                  <label>Institution</label>
                  <input {...register(`education.${index}.institution`)} />
                </div>
                <div className="form-group">
                  <label>Degree</label>
                  <input {...register(`education.${index}.degree`)} />
                </div>
                <div className="form-group">
                  <label>Field of Study</label>
                  <input {...register(`education.${index}.field`)} />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input {...register(`education.${index}.year`)} />
                </div>
              </div>
              <button type="button" onClick={() => removeEducation(index)} className="btn-remove">Remove</button>
            </div>
          ))}
        </div>

        <div className="form-actions">
          {initialData && <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button>}
          <button type="submit" className="btn-primary">Save Resume</button>
        </div>
      </form>
    </div>
  );
}
