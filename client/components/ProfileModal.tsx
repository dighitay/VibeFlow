
import React, { useState, useEffect } from "react";

export interface UserProfile {
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    phone: string;
    avatar: string;
    theme: "dark" | "light" | "system";
    password?: string;
}

interface ProfileModalProps {
    user: UserProfile;
    onSave: (user: UserProfile) => void;
    onClose: () => void;
    onLogout: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
    user,
    onSave,
    onClose,
    onLogout,
}) => {
    const [formData, setFormData] = useState<UserProfile>(user);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    useEffect(() => {
        setIsAnimating(true);
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };



    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData((prev) => ({ ...prev, avatar: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveAvatar = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent triggering the upload click
        setFormData((prev) => ({ ...prev, avatar: "" }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300">
            <div
                className={`w-full max-w-2xl bg-[#121212] border border-white/10 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh] transition-all duration-500 transform ${isAnimating ? "scale-100 opacity-100" : "scale-95 opacity-0"
                    }`}
            >
                {/* Header with Cover & Avatar */}
                <div className="relative h-48 bg-gradient-to-r from-zinc-800 to-zinc-900 group">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all z-20"
                    >
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path></svg>
                    </button>

                    <div className="absolute -bottom-16 left-8 flex items-end">
                        <div
                            className="relative group/avatar cursor-pointer"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <img
                                src={formData.avatar || `https://ui-avatars.com/api/?name=${formData.firstName || 'User'}&background=random`}
                                alt="Profile"
                                className="w-32 h-32 rounded-full border-4 border-[#121212] shadow-xl object-cover bg-zinc-800"
                            />
                            <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center backdrop-blur-sm transition-all">
                                <span className="text-xs font-bold uppercase tracking-widest text-white">
                                    {formData.avatar ? "Change" : "Upload"}
                                </span>
                            </div>
                            {formData.avatar && (
                                <button
                                    onClick={handleRemoveAvatar}
                                    className="absolute -top-1 -right-1 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-600 transition-all z-10"
                                    title="Remove Photo"
                                >
                                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                                        <path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168a1,1,0,0,1-1,1H64a1,1,0,0,1-1-1V64H192Z"></path>
                                    </svg>
                                </button>
                            )}
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="pt-20 px-8 pb-8 overflow-y-auto custom-scrollbar flex-1">
                    <h2 className="text-3xl font-black tracking-tight mb-1">{formData.firstName || 'User'} {formData.lastName}</h2>
                    <p className="text-white/40 font-medium mb-8">@{formData.username || 'username'} • VibeFlow Member</p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        {/* Personal Info */}
                        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">First Name</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all text-sm font-bold"
                                    placeholder="First Name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all text-sm font-bold"
                                    placeholder="Last Name"
                                />
                            </div>
                        </section>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Username</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all text-sm font-bold"
                                placeholder="@username"
                            />
                        </div>



                        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all text-sm font-bold"
                                    placeholder="name@example.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all text-sm font-bold"
                                    placeholder="+1 234 567 890"
                                />
                            </div>
                        </section>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password || ''}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all text-sm font-bold pr-12"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-all"
                                >
                                    {showPassword ? (
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M239.82,156.82a15.91,15.91,0,0,1-21.64,6.44L208,157.09V160a80,80,0,0,1-136.56,56.57l-1.07-1.1s0,0,0,0A16,16,0,1,1,92.6,192.83a48,48,0,0,0,81.33-32.83,8.23,8.23,0,0,1,0-1.87L173.9,137l-10-5.78a16,16,0,0,1,16-27.71l46.2,26.67A16,16,0,0,1,239.82,156.82Z"></path></svg>
                                    ) : (
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M128,48A96,96,0,0,0,32,144a16,16,0,0,0,32,0,64,64,0,0,1,128,0,16,16,0,0,0,32,0A96,96,0,0,0,128,48Zm0,128a32,32,0,1,1,32-32A32,32,0,0,1,128,176Zm0-48a16,16,0,1,0,16,16A16,16,0,0,0,128,128Z"></path></svg>
                                    )}
                                </button>
                            </div>
                        </div>



                        {/* Actions */}
                        <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                            <button
                                type="button"
                                onClick={onLogout}
                                className="px-6 py-4 rounded-2xl font-black text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white transition-all text-xs uppercase tracking-widest"
                            >
                                Sign Out
                            </button>
                            <div className="flex-1"></div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-4 rounded-2xl font-bold text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-10 py-4 rounded-2xl font-black text-black bg-white hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-widest shadow-xl"
                            >
                                Save Changes
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};
