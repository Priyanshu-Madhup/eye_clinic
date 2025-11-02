import React, { useState, useEffect } from 'react';
import { getFAQs } from '../utils/api';
import './Resources.css';

const Resources = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const response = await getFAQs();
      setFaqs(response.data);
    } catch (error) {
      console.error('Error fetching FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="resources">
      <section className="resources-hero">
        <h1>Patient Resources</h1>
        <p>Eye Care Tips & Frequently Asked Questions</p>
      </section>

      <section className="resources-content">
        <div className="container">
          <div className="eye-care-tips">
            <h2>Eye Care Tips</h2>
            <div className="tips-grid">
              <div className="tip-card">
                <div className="tip-icon">💧</div>
                <h3>Stay Hydrated</h3>
                <p>Drink plenty of water to keep your eyes moist and reduce dryness.</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">😎</div>
                <h3>Protect from UV</h3>
                <p>Wear sunglasses with UV protection when outdoors to prevent damage.</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">💻</div>
                <h3>Take Screen Breaks</h3>
                <p>Follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds.</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">🥗</div>
                <h3>Eat Healthy</h3>
                <p>Include foods rich in omega-3, vitamins C and E, and zinc in your diet.</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">😴</div>
                <h3>Get Enough Sleep</h3>
                <p>Ensure 7-8 hours of quality sleep to allow your eyes to rest and repair.</p>
              </div>
              <div className="tip-card">
                <div className="tip-icon">🚭</div>
                <h3>Don't Smoke</h3>
                <p>Smoking increases the risk of cataracts and age-related macular degeneration.</p>
              </div>
            </div>
          </div>

          <div className="faqs-section">
            <h2>Frequently Asked Questions</h2>
            {loading ? (
              <div className="loading">Loading FAQs...</div>
            ) : (
              <div className="faqs-list">
                {faqs.map((faq, index) => (
                  <div key={faq.id} className={`faq-item ${activeIndex === index ? 'active' : ''}`}>
                    <div className="faq-question" onClick={() => toggleFAQ(index)}>
                      <h3>{faq.question}</h3>
                      <span className="faq-toggle">{activeIndex === index ? '−' : '+'}</span>
                    </div>
                    {activeIndex === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="educational-content">
            <h2>Educational Resources</h2>
            <div className="content-grid">
              <div className="content-card">
                <h3>Common Eye Conditions</h3>
                <ul>
                  <li>Myopia (Nearsightedness)</li>
                  <li>Hyperopia (Farsightedness)</li>
                  <li>Astigmatism</li>
                  <li>Presbyopia</li>
                  <li>Cataracts</li>
                  <li>Glaucoma</li>
                </ul>
              </div>
              <div className="content-card">
                <h3>When to See a Doctor</h3>
                <ul>
                  <li>Sudden vision changes</li>
                  <li>Eye pain or discomfort</li>
                  <li>Persistent redness</li>
                  <li>Flashes of light or floaters</li>
                  <li>Double vision</li>
                  <li>Eye injury</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
