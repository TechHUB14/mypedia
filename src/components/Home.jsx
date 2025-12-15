import React, { useEffect, useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { motion } from "framer-motion";
import { FaDove, FaPaw, FaDragon, FaFish, FaFrog } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../assets/Home.css";

export const Home = () => {
  const [showAuth, setShowAuth] = useState(null); // 'login' | 'register'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsub;
  }, []);

  const handleAuth = async () => {
    if (!email || !password) {
      alert("Email and password required");
      return;
    }

    try {
      setLoading(true);
      if (showAuth === "register") {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        if (name) {
          await updateProfile(res.user, { displayName: name });
        }
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setShowAuth(null);
      setEmail("");
      setPassword("");
      setName("");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const categories = [
    { name: "Birds", icon: <FaDove />, path: "/birds" },
    { name: "Animals", icon: <FaPaw />, path: "/animals" },
    { name: "Reptiles", icon: <FaDragon />, path: "/reptiles" },
    { name: "Aquatic", icon: <FaFish />, path: "/aquatic" },
    { name: "Amphibians", icon: <FaFrog />, path: "/amphibians" },
  ];

  return (
    <div className="home">
      <motion.nav className="navbar" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <h2 className="logo">🌿 Wild Pedia</h2>
        <div className="auth-buttons">
          {user ? (
            <>
              <span className="user-name">🌿 {user.displayName || user.email}</span>
              <button className="btn ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="btn ghost" onClick={() => setShowAuth('login')}>Login</button>
              <button className="btn primary" onClick={() => setShowAuth('register')}>Register</button>
            </>
          )}
        </div>
      </motion.nav>

      <motion.header className="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <h1>Document the Wild</h1>
        <p>Personal wildlife observations • Forest inspired journal</p>
      </motion.header>

      <section className="category-grid">
        {categories.map((item, index) => (
          <motion.div
            key={item.name}
            className="category-card"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.12 }}
            onClick={() => navigate(item.path)}
            style={{ cursor: "pointer" }}
          >
            <div className="icon">{item.icon}</div>
            <h3>{item.name}</h3>
          </motion.div>
        ))}
      </section>

      {showAuth && (
        <motion.div className="auth-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <motion.div className="auth-modal" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
            <h2>{showAuth === 'login' ? 'Welcome Back 🌲' : 'Join the Wild 🌿'}</h2>
            {showAuth === 'register' && (
              <input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="btn primary full"
              disabled={loading}
              onClick={handleAuth}
            >
              {loading
                ? "Please wait..."
                : showAuth === 'login'
                ? 'Login'
                : 'Register'}
            </button>
            <button className="close" onClick={() => setShowAuth(null)}>×</button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};