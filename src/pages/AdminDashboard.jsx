import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Image as ImageIcon, MessageSquare, Trash2, Upload } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('gallery');
  const [submissions, setSubmissions] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    fetchSubmissions();
    fetchGallery();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const res = await fetch('/api/submissions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSubmissions(data);
      }
    } catch (err) {
      console.error('Failed to fetch submissions', err);
    }
  };

  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/gallery');
      if (res.ok) {
        const data = await res.json();
        setGallery(data);
      }
    } catch (err) {
      console.error('Failed to fetch gallery', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        fetchGallery();
      } else {
        alert('Upload failed');
      }
    } catch (err) {
      console.error('Upload error', err);
    } finally {
      setUploading(false);
      e.target.value = ''; // Reset input
    }
  };

  const handleDeleteImage = async (filename) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      const res = await fetch(`/api/admin/gallery/${filename}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchGallery();
      }
    } catch (err) {
      console.error('Delete error', err);
    }
  };

  const handleToggleProcessed = async (id, currentStatus) => {
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ processed: !currentStatus })
      });
      if (res.ok) {
        fetchSubmissions();
      }
    } catch (err) {
      console.error('Update error', err);
    }
  };

  const handleDeleteSubmission = async (id) => {
    if (!window.confirm('Delete this submission?')) return;
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        fetchSubmissions();
      }
    } catch (err) {
      console.error('Delete error', err);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <nav className="bg-primary text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-serif">Timamu Admin</h1>
        <button onClick={handleLogout} className="flex items-center gap-2 hover:text-accent transition-colors">
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`pb-4 px-4 flex items-center gap-2 font-medium text-sm transition-colors ${
              activeTab === 'gallery' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <ImageIcon className="w-5 h-5" /> Photo Gallery
          </button>
          <button
            onClick={() => setActiveTab('submissions')}
            className={`pb-4 px-4 flex items-center gap-2 font-medium text-sm transition-colors ${
              activeTab === 'submissions' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <MessageSquare className="w-5 h-5" /> Submissions
          </button>
        </div>

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif text-primary">Manage Gallery</h2>
              <div>
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  onChange={handleUpload}
                  className="hidden"
                  disabled={uploading}
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer bg-accent text-primary px-4 py-2 rounded-sm text-sm font-bold flex items-center gap-2 hover:bg-accent/90 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  {uploading ? 'Uploading...' : 'Upload Photo'}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {gallery.map((img) => (
                <div key={img.id} className="relative group bg-white p-2 rounded-sm shadow-sm border border-gray-100">
                  <img src={img.url} alt={img.name} className="w-full h-48 object-cover rounded-sm" />
                  <button
                    onClick={() => handleDeleteImage(img.name)}
                    className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-md"
                    title="Delete Image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {gallery.length === 0 && (
                <div className="col-span-full py-12 text-center text-gray-500">
                  No photos uploaded yet.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Submissions Tab */}
        {activeTab === 'submissions' && (
          <div>
            <h2 className="text-2xl font-serif text-primary mb-6">Form Submissions</h2>
            <div className="bg-white shadow-sm rounded-sm overflow-hidden border border-gray-100">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {submissions.map((sub) => (
                    <React.Fragment key={sub.id}>
                      <tr className={sub.processed ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(sub.timestamp).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 uppercase">
                            {sub.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          <div className="font-medium">{sub.name}</div>
                          <div className="text-gray-500">{sub.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button 
                            onClick={() => handleToggleProcessed(sub.id, sub.processed)}
                            className={`px-3 py-1 text-xs font-medium rounded-full ${
                              sub.processed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {sub.processed ? 'Resolved' : 'Pending'}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                          <button 
                            onClick={() => setExpandedId(expandedId === sub.id ? null : sub.id)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            {expandedId === sub.id ? 'Hide' : 'View'}
                          </button>
                          <button 
                            onClick={() => handleDeleteSubmission(sub.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                      {expandedId === sub.id && (
                        <tr className="bg-blue-50/50">
                          <td colSpan="5" className="px-6 py-4">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                              {sub.phone && (
                                <div><span className="font-bold text-gray-700">Phone:</span> {sub.phone}</div>
                              )}
                              {sub.sessionType && (
                                <div><span className="font-bold text-gray-700">Session:</span> {sub.sessionType}</div>
                              )}
                              {sub.preferredDate && (
                                <div><span className="font-bold text-gray-700">Date:</span> {sub.preferredDate}</div>
                              )}
                              {sub.preferredTime && (
                                <div><span className="font-bold text-gray-700">Time:</span> {sub.preferredTime}</div>
                              )}
                              {sub.highestEducation && (
                                <div><span className="font-bold text-gray-700">Education:</span> {sub.highestEducation}</div>
                              )}
                              {sub.kcseGrade && (
                                <div><span className="font-bold text-gray-700">KCSE:</span> {sub.kcseGrade}</div>
                              )}
                              {sub.studyMode && (
                                <div><span className="font-bold text-gray-700">Study Mode:</span> {sub.studyMode}</div>
                              )}
                              {sub.subject && (
                                <div><span className="font-bold text-gray-700">Subject:</span> {sub.subject}</div>
                              )}
                              {sub.message && (
                                <div className="col-span-full mt-2">
                                  <span className="font-bold text-gray-700 block mb-1">Message/Details:</span>
                                  <p className="whitespace-pre-wrap bg-white p-3 rounded border border-blue-100">{sub.message}</p>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                  {submissions.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                        No submissions yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
