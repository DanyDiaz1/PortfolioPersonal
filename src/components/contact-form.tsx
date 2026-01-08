
"use client";

import React from 'react';
import { useForm as useFormHook } from 'react-hook-form';
import { useForm as useFormspree } from '@formspree/react';
import { SectionContainer } from '@/components/ui/section-container';
import { FaPaperPlane, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

type FormData = {
    name: string;
    email: string;
    message: string;
};

export const ContactForm = () => {
    // 1. Setup Formspree hook
    // ruseFormspree("xgovgqqj") with the Form ID you get from formspree.io
    const [state, handleSubmitFormspree] = useFormspree("xgovgqqj");

    // 2. Setup react-hook-form
    const { register, handleSubmit, reset, formState: { errors } } = useFormHook<FormData>();

    // 3. Custom submit handler if we want to combine them
    // However, the easiest way with Formspree is to pass its handler to onSubmit
    // But we want client-side validation first.

    // Pattern: react-hook-form validates -> onSubmit calls Formspree
    const onSubmit = (data: FormData) => {
        handleSubmitFormspree(data);
    };

    // 4. Handle success state from Formspree
    if (state.succeeded) {
        return (
            <SectionContainer id="contact" className="bg-slate-950">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="h-full flex flex-col items-center justify-center text-center space-y-4 text-emerald-400 py-12"
                        >
                            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4">
                                <FaPaperPlane className="text-3xl" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                            <p className="text-slate-400">Thanks for reaching out. I'll get back to you shortly.</p>

                            <button
                                onClick={() => window.location.reload()}
                                className="mt-6 text-sm text-emerald-500 hover:text-emerald-400 underline"
                            >
                                Send another message
                            </button>
                        </motion.div>
                    </div>
                </div>
            </SectionContainer>
        );
    }

    return (
        <SectionContainer id="contact" className="bg-slate-950">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
                    <p className="text-slate-400">
                        Interested in working together or have a question? Feel free to reach out.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="flex flex-col justify-center space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Contact Information</h3>
                            <p className="text-slate-400">
                                I'm currently opening to new opportunities.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <a href="mailto:danielferdiazz@gmail.com" className="flex items-center space-x-4 text-emerald-400 hover:text-emerald-300 transition group">
                                <div className="p-3 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition">
                                    <FaEnvelope className="text-2xl" />
                                </div>
                                <span className="text-lg">danielferdiazz@gmail.com</span>
                            </a>
                        </div>

                        <div className="pt-8 border-t border-slate-800">
                            <p className="text-slate-500 text-sm">
                                Availability: Mon - Fri, 9am - 6pm EST
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                                <input
                                    {...register("name", { required: "Name is required" })}
                                    type="text"
                                    className={`w-full px-4 py-3 bg-slate-950 border ${errors.name ? 'border-red-500' : 'border-slate-700 focus:border-emerald-500'} rounded-lg text-white outline-none transition-colors`}
                                    placeholder="John Doe"
                                    disabled={state.submitting}
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                                <input
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        }
                                    })}
                                    type="email"
                                    className={`w-full px-4 py-3 bg-slate-950 border ${errors.email ? 'border-red-500' : 'border-slate-700 focus:border-emerald-500'} rounded-lg text-white outline-none transition-colors`}
                                    placeholder="john@example.com"
                                    disabled={state.submitting}
                                />
                                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                                <textarea
                                    {...register("message", { required: "Message is required" })}
                                    rows={4}
                                    className={`w-full px-4 py-3 bg-slate-950 border ${errors.message ? 'border-red-500' : 'border-slate-700 focus:border-emerald-500'} rounded-lg text-white outline-none transition-colors resize-none`}
                                    placeholder="How can I help you?"
                                    disabled={state.submitting}
                                />
                                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={state.submitting}
                                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {state.submitting ? (
                                    <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        Send Message <FaPaperPlane className="text-sm" />
                                    </>
                                )}
                            </button>

                            {/* Optional: Show generic error from Formspree */}
                            {state.errors && (
                                <p className="text-red-500 text-sm text-center">
                                    Something went wrong. Please try again later.
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </SectionContainer>
    );
};
