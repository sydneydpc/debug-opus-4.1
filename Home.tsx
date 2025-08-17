import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Search, Mail, Home as HomeIcon } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_URL_HERE';
const supabaseAnonKey = 'YOUR_KEY_HERE';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

function Home() {
    const [formData, setFormData] = useState({
        wishlist: '',
        name: '',
        gender: '',
        email: '',
        budget: '',
        location: '',
        heard_about_us: '',
        buyer_confirm: false,
    });

    const [contactForm, setContactForm] = useState({
        email: '',
        message: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.buyer_confirm) {
            alert('Please confirm you are actively looking to purchase a property.');
            return;
        }
        try {
            const { data, error } = await supabase
                .from('property_requests')
                .insert([formData]);
            if (error) {
                console.error('Error:', error);
                alert(`Failed to submit: ${error.message}`);
            } else {
                alert('Successfully submitted!');
                setFormData({ wishlist: '', name: '', gender: '', email: '', budget: '', location: '', heard_about_us: '', buyer_confirm: false });
            }
        } catch (err) {
            console.error('Error:', err);
        }
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data, error } = await supabase
                .from('contact_messages')
                .insert([contactForm]);
            if (error) {
                alert(`Failed: ${error.message}`);
            } else {
                alert('Message sent!');
                setContactForm({ email: '', message: '' });
            }
        } catch (err) {
            console.error('Error:', err);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleContactChange = (e) => {
        const { name, value } = e.target;
        setContactForm(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <header className="bg-white p-12 text-center">
                <div className="relative">
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                        <div className="w-12 h-6 border-t-2 border-teal-500 flex items-center justify-center">
                            <HomeIcon className="w-4 h-4 text-teal-500" />
                        </div>
                    </div>
                </div>
                <h1 className="text-5xl font-light text-teal-900 mb-4">Dream Property Connector</h1>
                <p className="text-teal-600 mb-4">Linking Sydney (Australia) Buyers to Better-Matched Opportunities</p>
                <p className="text-teal-600 mb-4">Free Property Matching for Active Buyers Only</p>
                <div className="inline-block px-6 py-2 rounded-full bg-teal-50 text-teal-700">
                    Free Property Matching Service
                </div>
            </header>
            
            <main className="flex-1 flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 bg-teal-100 p-8 md:p-12 flex items-center justify-center">
                    <div className="w-full max-w-md">
                        <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
                            <h2 className="text-2xl font-light text-teal-900 mb-6 text-center">Find Your Dream Property</h2>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="block text-sm text-teal-900">Preferred Location:</label>
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="e.g., Sydney, Ryde, North Sydney"
                                        className="w-full px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm text-teal-900">Budget Range:</label>
                                    <input
                                        type="text"
                                        name="budget"
                                        placeholder="e.g. $1.2M - $1.5M"
                                        className="w-full px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        value={formData.budget}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm text-teal-900">Property Requirements:</label>
                                    <textarea
                                        name="wishlist"
                                        placeholder="e.g., 3 bedrooms, 2 bathrooms, garden"
                                        rows={3}
                                        className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                                        value={formData.wishlist}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm text-teal-900">Your Full Name:</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="e.g. John Smith"
                                        className="w-full px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm text-teal-900">Gender:</label>
                                    <div className="flex space-x-4">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="Male"
                                                className="mr-2"
                                                checked={formData.gender === 'Male'}
                                                onChange={handleInputChange}
                                            />
                                            <span>Male</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="Female"
                                                className="mr-2"
                                                checked={formData.gender === 'Female'}
                                                onChange={handleInputChange}
                                            />
                                            <span>Female</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm text-teal-900">Email:</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="w-full px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center space-x-2 text-sm cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="buyer_confirm"
                                            className="accent-teal-600"
                                            checked={formData.buyer_confirm}
                                            onChange={handleInputChange}
                                        />
                                        <span>I confirm I'm actively looking to purchase a property (not renting).</span>
                                    </label>
                                </div>
                                <button
                                    onClick={handleSubmit}
                                    className="w-full bg-teal-600 text-white px-5 py-3 rounded-full hover:bg-teal-700 transition-colors"
                                    disabled={!formData.buyer_confirm}
                                >
                                    Submit Property Request
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="w-full md:w-1/2 relative min-h-[600px]">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: 'url(https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)'
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                </div>
            </main>

            <footer className="bg-teal-900 text-white py-8 px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-light mb-4">Dream Property Connector</h3>
                        <p className="text-teal-200">We connect property seekers with their dream homes.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-light mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-teal-200">
                            <li><Link to="/" className="hover:text-white">Home</Link></li>
                            <li>
                                <a href="mailto:info@sydneydpc.com?subject=Buyer%20Blind%20Spot%20Analyser" className="hover:text-white">
                                    Buyer Blind Spot Analyser (Early Access)
                                </a>
                            </li>
                            <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
                            <li><Link to="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-light mb-4">Contact</h3>
                        <p className="text-teal-200">Email: info@sydneydpc.com</p>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-teal-800 text-center text-teal-300">
                    <p>© 2025 Dream Property Connector. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default Home;
