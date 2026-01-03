import React, { useState } from 'react';
import '../styles/AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);

    if (!isOpen) return null;

    return (
        <>
            <div className="auth-overlay" onClick={onClose}></div>
            <div className="auth-modal">
                <button className="auth-close" onClick={onClose}>&times;</button>
                <h2 className="auth-title">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>

                <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                    {!isLogin && (
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="Enter your name" required />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email" required />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Enter your password" required />
                    </div>

                    <button type="submit" className="btn btn-primary auth-submit">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <p className="auth-footer">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button className="auth-switch" onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </>
    );
};

export default AuthModal;
