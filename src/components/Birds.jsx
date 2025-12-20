import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaFilter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import "../assets/Birds.css";
import {locationData} from "../components/locations";
export const Birds = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
  country: "",
  state: "",
  district: ""
});

  const [birds, setBirds] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", country: "", state: "", district: "", image: "", wiki: "" });

  const birdsCollectionRef = collection(db, "birds");

  useEffect(() => {
    const fetchBirds = async () => {
      const snapshot = await getDocs(birdsCollectionRef);
      const birdsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBirds(birdsData);
    };
    fetchBirds();
  }, []);

  const handleAddSighting = async () => {
    const { name, country, state, district, image, wiki } = formData;
    if (name && country && state && district && image && wiki) {
      await addDoc(birdsCollectionRef, {
        name,
        country,
        state,
        district,
        image,
        wiki,
        userId: auth.currentUser?.uid || null,
        timestamp: serverTimestamp(),
      });

      const snapshot = await getDocs(birdsCollectionRef);
      const birdsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBirds(birdsData);
      setShowForm(false);
      setFormData({ name: "", country: "", state: "", district: "", image: "", wiki: "" });
    } else {
      alert("Please fill all fields");
    }
  };

  const filteredBirds = birds.filter(bird => {
    return (
      bird.name.toLowerCase().includes(search.toLowerCase()) &&
      (filters.country ? bird.country === filters.country : true) &&
      (filters.state ? bird.state === filters.state : true) &&
      (filters.district ? bird.district === filters.district : true)
    );
  });

  return (
    <div className="birds-page">
      
      <aside className="sidebar">
        <div className="search-bar">
          <FaSearch />
          <input 
            placeholder="Search birds..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
          />
          <FaFilter onClick={() => setFilterOpen(!filterOpen)} style={{ cursor: 'pointer' }} />
        </div>
        {filterOpen && (
  <div className="filters">

    {/* Country */}
    <select
      value={filters.country}
      onChange={(e) =>
        setFilters({ country: e.target.value, state: "", district: "" })
      }
    >
      <option value="">Select Country</option>
      {Object.keys(locationData).map((country) => (
        <option key={country} value={country}>
          {country}
        </option>
      ))}
    </select>

    {/* State */}
    <select
      value={filters.state}
      disabled={!filters.country}
      onChange={(e) =>
        setFilters({ ...filters, state: e.target.value, district: "" })
      }
    >
      <option value="">Select State</option>
      {filters.country &&
        Object.keys(locationData[filters.country]).map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
    </select>

    {/* District */}
    <select
      value={filters.district}
      disabled={!filters.state}
      onChange={(e) =>
        setFilters({ ...filters, district: e.target.value })
      }
    >
      <option value="">Select District</option>
      {filters.country &&
        filters.state &&
        locationData[filters.country][filters.state].map((district) => (
          <option key={district} value={district}>
            {district}
          </option>
        ))}
    </select>

  </div>
)}

      </aside>

      <main className="birds-main">
        <div className="top-bar">
          <h2>Bird Sightings</h2>
          <button className="btn primary" onClick={() => setShowForm(true)}>Add New Sighting</button>
          <button className="btn primary" onClick={() => navigate(-1)}>← Back</button>
        </div>

        {showForm && (
          <motion.div className="sighting-form" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            <h3>Add New Bird Sighting</h3>
            <input placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <input placeholder="Country" value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} />
            <input placeholder="State" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
            <input placeholder="District" value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} />
            <input placeholder="Image URL" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
            <input placeholder="Wikipedia Link" value={formData.wiki} onChange={(e) => setFormData({ ...formData, wiki: e.target.value })} />
            <div className="form-buttons">
              <button className="btn primary" onClick={handleAddSighting}>Save</button>
              <button className="btn ghost" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </motion.div>
        )}

        <section className="birds-grid">
          {filteredBirds.map(bird => (
            <motion.div key={bird.id} className="bird-card" whileHover={{ scale: 1.05 }}>
              <img src={bird.image} alt={bird.name} className="bird-image" />
              <h3>{bird.name}</h3>
              <p>{bird.country} | {bird.state} | {bird.district}</p>
              <a href={bird.wiki} target="_blank" rel="noopener noreferrer" className="btn ghost">View Wiki</a>
            </motion.div>
          ))}
        </section>
      </main>
    </div>
  );
};