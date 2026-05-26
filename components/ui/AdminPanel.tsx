'use client';
import { useState } from 'react';
import { X, Upload, Trash2, Eye } from 'lucide-react';

interface AdminPost {
  id: string;
  title: string;
  type: 'photo' | 'video';
  url: string;
  category: string;
  description: string;
  uploadedAt: string;
}

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [posts, setPosts] = useState<AdminPost[]>([
    {
      id: '1',
      title: 'Night Pulse Festival 2024',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&q=80',
      category: 'Festival',
      description: 'Incredible night festival with 5000+ attendees',
      uploadedAt: '2 days ago',
    },
    {
      id: '2',
      title: 'Luxury Wedding Ceremony',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80',
      category: 'Wedding',
      description: 'Magical wedding ceremony in Kisumu',
      uploadedAt: '5 days ago',
    },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Concert',
    type: 'photo',
    url: '',
  });

  const [showForm, setShowForm] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.url) {
      alert('Please fill in all required fields');
      return;
    }

    const newPost: AdminPost = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      type: formData.type as 'photo' | 'video',
      url: formData.url,
      uploadedAt: 'just now',
    };

    setPosts((prev) => [newPost, ...prev]);
    setFormData({ title: '', description: '', category: 'Concert', type: 'photo', url: '' });
    setShowForm(false);
  };

  const deletePost = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts((prev) => prev.filter((post) => post.id !== id));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-gradient-to-b from-[#1a1a1a] to-obsidian rounded-xl border border-white/10 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-obsidian/95 backdrop-blur border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <h2 className="font-cormorant text-3xl italic text-cream">Admin Panel</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X size={24} className="text-cream" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Add New Post Button */}
          <button
            onClick={() => setShowForm(!showForm)}
            className="mb-6 w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
          >
            <Upload size={20} />
            {showForm ? 'Cancel' : 'Add New Event Content'}
          </button>

          {/* Form */}
          {showForm && (
            <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white/5 rounded-lg border border-white/10">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-cream text-sm font-medium mb-2 block">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Event title"
                    className="w-full bg-black/50 border border-white/20 rounded px-4 py-2 text-cream placeholder-cream/30 focus:outline-none focus:border-gold-400"
                    required
                  />
                </div>
                <div>
                  <label className="text-cream text-sm font-medium mb-2 block">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full bg-black/50 border border-white/20 rounded px-4 py-2 text-cream focus:outline-none focus:border-gold-400"
                  >
                    <option value="Concert">Concert</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Festival">Festival</option>
                    <option value="Party">Party</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Nightlife">Nightlife</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-cream text-sm font-medium mb-2 block">Content Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full bg-black/50 border border-white/20 rounded px-4 py-2 text-cream focus:outline-none focus:border-gold-400"
                  >
                    <option value="photo">Photo</option>
                    <option value="video">Video</option>
                  </select>
                </div>
                <div>
                  <label className="text-cream text-sm font-medium mb-2 block">Media URL *</label>
                  <input
                    type="url"
                    name="url"
                    value={formData.url}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full bg-black/50 border border-white/20 rounded px-4 py-2 text-cream placeholder-cream/30 focus:outline-none focus:border-gold-400"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="text-cream text-sm font-medium mb-2 block">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Event description..."
                  className="w-full bg-black/50 border border-white/20 rounded px-4 py-2 text-cream placeholder-cream/30 focus:outline-none focus:border-gold-400 resize-none"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-black font-semibold py-2 rounded transition-colors"
              >
                Upload Content
              </button>
            </form>
          )}

          {/* Posts List */}
          <div>
            <h3 className="text-cream font-semibold text-lg mb-4">
              Event Gallery ({posts.length})
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:border-gold-400/50 transition-colors"
                >
                  {/* Thumbnail */}
                  <div className="relative h-40 overflow-hidden bg-black/50">
                    {post.type === 'photo' ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.url}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-black/70">
                        <Eye size={40} className="text-gold-400" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-gold-400 font-semibold">
                      {post.type.toUpperCase()}
                    </div>
                    <div className="absolute top-2 left-2 bg-gold-500 text-black px-2 py-1 rounded text-xs font-semibold">
                      {post.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h4 className="text-cream font-semibold mb-1 line-clamp-2">{post.title}</h4>
                    <p className="text-cream/60 text-sm mb-2 line-clamp-2">{post.description}</p>
                    <p className="text-cream/40 text-xs mb-4">{post.uploadedAt}</p>

                    {/* Actions */}
                    <button
                      onClick={() => deletePost(post.id)}
                      className="w-full bg-red-500/20 hover:bg-red-500/40 text-red-400 py-2 rounded transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
