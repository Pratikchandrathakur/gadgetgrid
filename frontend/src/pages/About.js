import React from 'react';
import { Zap, Shield, TrendingUp, Users, Award, Globe } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - TechViz</title>
        <meta name="description" content="Learn about TechViz, your destination for premium technology products with stunning 3D visualization." />
      </Helmet>

      <div className="min-h-screen bg-slate-950 pt-28 pb-12" data-testid="about-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="text-center mb-20">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">TechViz</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-3xl mx-auto">
              We're revolutionizing the way people shop for technology with immersive 3D visualization and premium products.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 mb-20 border border-slate-700/50">
            <h2 className="text-4xl font-bold text-white mb-6 text-center">
              Our Mission
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              At TechViz, we believe that buying technology should be as exciting as using it. Our mission is to provide customers with an unparalleled shopping experience through cutting-edge 3D visualization technology, allowing you to explore every detail of our products before making a purchase. We're committed to offering only the highest quality tech products backed by exceptional customer service.
            </p>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Zap className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">Innovation</h3>
                <p className="text-slate-400">
                  We constantly push boundaries to bring you the latest technology and shopping experiences.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Shield className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">Trust</h3>
                <p className="text-slate-400">
                  Your security and satisfaction are our top priorities. We guarantee authentic products and secure transactions.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <TrendingUp className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">Excellence</h3>
                <p className="text-slate-400">
                  We curate only the best products and provide exceptional service at every touchpoint.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Users className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">Customer Focus</h3>
                <p className="text-slate-400">
                  Every decision we make is guided by what's best for our customers and their experience.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Award className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">Quality</h3>
                <p className="text-slate-400">
                  We partner with leading brands to ensure you receive only premium, authentic products.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50">
                <Globe className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-3">Accessibility</h3>
                <p className="text-slate-400">
                  Making cutting-edge technology accessible to everyone, everywhere, through innovative solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                10K+
              </div>
              <div className="text-slate-400">Happy Customers</div>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-slate-400">Products</div>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                50+
              </div>
              <div className="text-slate-400">Countries</div>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <div className="text-slate-400">Support</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;