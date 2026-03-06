import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductItem from './ProductItem';
import {useAuth} from '../contexts/AuthContext';


function Shop() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Nordic Chair",
      price: "50.00",
      image: "/images/product-1.png",
      category: "Chairs",
      description: "Beautiful Nordic Chair"
    },
    {
      id: 2,
      name: "Kruzo Aero Chair",
      price: "78.00",
      image: "/images/product-2.png",
      category: "Chairs",
      description: "Comfortable Kruzo Aero Chair"
    },
    {
      id: 3,
      name: "Ergonomic Chair",
      price: "43.00",
      image: "/images/product-3.png",
      category: "Chairs",
      description: "Ergonomic Office Chair"
    },
    {
      id: 4,
      name: "Modern Sofa",
      price: "299.00",
      image: "/images/couch.png",
      category: "Sofas",
      description: "Comfortable Modern Sofa"
    }
  ]);
  
  const [categories, setCategories] = useState([
    { id: 1, name: "All", slug: "all" },
    { id: 2, name: "Chairs", slug: "chairs" },
    { id: 3, name: "Sofas", slug: "sofas" },
    { id: 4, name: "Tables", slug: "tables" }
  ]);
  
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // For demo, we'll use static data. Uncomment to fetch from Django:
  /*
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let url = 'http://localhost:8000/api/products/';
      if (selectedCategory !== 'all') {
        url += `?category=${selectedCategory}`;
      }
      const response = await axios.get(url);
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/categories/');
      setCategories([{ id: 0, name: "All", slug: "all" }, ...response.data]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };
  */

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => 
        product.category.toLowerCase() === selectedCategory.toLowerCase()
      );

  

  return (
    <div className="untree_co-section product-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-12">
            <div className="mb-5">
              <h2 className="section-title">Our Products</h2>
            </div>
            
            {/* Category Filter */}
            <div className="mb-4">
              <div className="btn-group" role="group">
                {categories.map(category => (
                  <button 
                    key={category.id}
                    type="button" 
                    className={`btn ${selectedCategory === category.slug ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setSelectedCategory(category.slug)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {loading ? (
            <div className="col-12 text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="col-12 text-center">
              <p>No products found in this category.</p>
            </div>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className="col-12 col-md-6 col-lg-4 col-xl-3 mb-4">
                <ProductItem product={product} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Shop;