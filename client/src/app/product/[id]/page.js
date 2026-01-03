"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { products, formattedPrice } from '@/lib/data';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { Share2, Heart, Box } from 'lucide-react';

export default function ProductPage() {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const [activeTab, setActiveTab] = useState('image'); // 'image' or '3d'

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Product not found.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-24 pb-16">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                        {/* Left: Media Gallery */}
                        <div className="space-y-4">
                            <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden rounded-sm group">
                                {activeTab === 'image' ? (
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-125 cursor-zoom-in"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-neutral-100 text-neutral-400">
                                        <div className="text-center">
                                            <Box className="w-16 h-16 mx-auto mb-2 opacity-50 animate-pulse" />
                                            <p className="text-sm font-medium">3D Model Viewer</p>
                                            <p className="text-xs">Loading 3D Assets...</p>
                                        </div>
                                    </div>
                                )}

                                {/* View Toggles */}
                                <div className="absolute top-4 left-4 flex gap-2">
                                    <button
                                        onClick={() => setActiveTab('image')}
                                        className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md transition-colors ${activeTab === 'image' ? 'bg-black text-white' : 'bg-white/80 hover:bg-white'}`}
                                    >
                                        Photo
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('3d')}
                                        className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md transition-colors ${activeTab === '3d' ? 'bg-black text-white' : 'bg-white/80 hover:bg-white'}`}
                                    >
                                        3D View
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right: Product Details */}
                        <div className="flex flex-col justify-center space-y-8">
                            <div>
                                <p className="text-sm text-muted-foreground uppercase tracking-widest mb-2">{product.category}</p>
                                <h1 className="text-3xl md:text-5xl font-heading font-medium mb-4">{product.name}</h1>
                                <p className="text-2xl text-primary font-medium">{formattedPrice(product.price)}</p>
                            </div>

                            <p className="text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>

                            {/* Specs */}
                            <div className="grid grid-cols-2 gap-4 py-6 border-t border-b border-border/10">
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key}>
                                        <span className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">{key}</span>
                                        <span className="font-medium text-foreground">{value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="space-y-4 pt-4">
                                <Button size="lg" className="w-full text-base py-6">Add to Cart</Button>
                                <div className="flex gap-4">
                                    <Button variant="outline" className="flex-1">
                                        <Heart className="w-4 h-4 mr-2" /> Wishlist
                                    </Button>
                                    <Button variant="outline" className="flex-1">
                                        <Share2 className="w-4 h-4 mr-2" /> Share
                                    </Button>
                                </div>
                            </div>

                            {/* Trust Indicators */}
                            <div className="grid grid-cols-3 gap- text-center text-xs text-muted-foreground pt-8">
                                <div>
                                    <span className="block mb-2 text-xl">🛡️</span>
                                    Secure Checkout
                                </div>
                                <div>
                                    <span className="block mb-2 text-xl">🚚</span>
                                    Free Shipping
                                </div>
                                <div>
                                    <span className="block mb-2 text-xl">💎</span>
                                    Lifetime Warranty
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
