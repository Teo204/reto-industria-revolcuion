import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => (
  <motion.header
    className="header"
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ type: 'spring', stiffness: 100 }}
  >
    <h1>EcoInfra AI</h1>
    <nav>
      <Link to="/">Dashboard</Link>
      <Link to="/designer">Diseñador IA</Link>
    </nav>
  </motion.header>
);

export default Header;