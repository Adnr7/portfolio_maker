import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from '../utils/validation';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import './Profile.css';

export default function Profile() {
  const user = useAuthStore(state => state.user);
  const updateProfile = useAuthStore(state => state.updateProfile);
  const logout = useAuthStore(state => state.logout);
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      bio: user?.bio || '',
      website: user?.website || '',
      phone: user?.phone || ''
    }
  });

  const onSubmit = (data) => {
    const result = updateProfile(data);
    if (result.success) {
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } else {
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="profile-info">
          <h1>{user?.name}</h1>
          <p>{user?.email}</p>
          <span className="profile-badge">{user?.plan || 'Free'} Plan</span>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <div className="section-header">
            <h2>Personal Information</h2>
            {!isEditing && (
              <button onClick={() => setIsEditing(true)} className="btn-edit">
                Edit Profile
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
              <div className="form-group">
                <label>Full Name</label>
                <input {...register('name')} />
                {errors.name && <span className="error-message">{errors.name.message}</span>}
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" {...register('email')} />
                {errors.email && <span className="error-message">{errors.email.message}</span>}
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea {...register('bio')} rows={4} />
                {errors.bio && <span className="error-message">{errors.bio.message}</span>}
              </div>

              <div className="form-group">
                <label>Website</label>
                <input {...register('website')} placeholder="https://yourwebsite.com" />
                {errors.website && <span className="error-message">{errors.website.message}</span>}
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input {...register('phone')} />
                {errors.phone && <span className="error-message">{errors.phone.message}</span>}
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-details">
              <div className="detail-item">
                <span className="detail-label">Name:</span>
                <span className="detail-value">{user?.name}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{user?.email}</span>
              </div>
              {user?.bio && (
                <div className="detail-item">
                  <span className="detail-label">Bio:</span>
                  <span className="detail-value">{user.bio}</span>
                </div>
              )}
              {user?.website && (
                <div className="detail-item">
                  <span className="detail-label">Website:</span>
                  <span className="detail-value">
                    <a href={user.website} target="_blank" rel="noopener noreferrer">
                      {user.website}
                    </a>
                  </span>
                </div>
              )}
              {user?.phone && (
                <div className="detail-item">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{user.phone}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>Account Statistics</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">{user?.usageStats?.portfolios || 0}</div>
              <div className="stat-label">Portfolios</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{user?.usageStats?.views || 0}</div>
              <div className="stat-label">Total Views</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{Math.round((user?.usageStats?.storage || 0) / 1024)}KB</div>
              <div className="stat-label">Storage Used</div>
            </div>
          </div>
        </div>

        <div className="profile-section danger-zone">
          <h2>Danger Zone</h2>
          <p>Once you delete your account, there is no going back.</p>
          <button onClick={logout} className="btn-danger">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
