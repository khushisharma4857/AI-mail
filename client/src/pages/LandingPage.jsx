import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="glass border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">
              Y
            </div>
            <span className="text-xl font-semibold gradient-text">YantraMail AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="btn-secondary text-sm">
              Sign In
            </Link>
            <Link to="/login" className="btn-primary text-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Write.</span><br />
              <span className="gradient-text">Send.</span><br />
              <span className="gradient-text">Follow Up.</span><br />
              <span className="text-white">Close Deals.</span><br />
              <span className="text-primary">Automatically.</span>
            </h1>
            <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">
              The premium AI email assistant that helps businesses communicate better, 
              faster, and more effectively.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/login" className="btn-primary text-lg px-8">
                Start Free
              </Link>
              <button className="btn-outline text-lg px-8">
                Book Demo
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose YantraMail AI</h2>
            <p className="text-white/60 text-lg">Powerful features to transform your email workflow</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🤖', title: 'AI-Powered Writing', desc: 'Generate professional emails in seconds with our advanced AI' },
              { icon: '📧', title: 'Smart Campaigns', desc: 'Create and manage bulk email campaigns with personalization' },
              { icon: '📊', title: 'Analytics Dashboard', desc: 'Track opens, replies, and conversions in real-time' },
              { icon: '👥', title: 'Contact Management', desc: 'Organize contacts with smart grouping and tags' },
              { icon: '⚡', title: 'Auto Follow-ups', desc: 'Never miss a follow-up with intelligent reminders' },
              { icon: '🔒', title: 'Secure & Private', desc: 'Enterprise-grade security for your communications' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-accent/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-white/60 text-lg">Start free, upgrade as you grow</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { name: 'Starter', price: '$0', period: '/month', features: ['100 emails/month', 'Basic AI generation', 'Email templates', '5 contacts'] },
              { name: 'Pro', price: '$29', period: '/month', features: ['Unlimited emails', 'Advanced AI features', 'Campaign management', 'Unlimited contacts', 'Analytics dashboard'], popular: true },
              { name: 'Business', price: '$99', period: '/month', features: ['Everything in Pro', 'Team collaboration', 'API access', 'Priority support', 'Custom integrations'] },
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`card p-8 relative ${plan.popular ? 'border-primary bg-primary/10' : ''}`}
              >
                {plan.popular && (
                  <span className="absolute top-4 right-4 bg-primary text-white text-xs px-2 py-1 rounded-full">
                    Popular
                  </span>
                )}
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-white/60">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span>
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/login" className={`block text-center py-3 rounded-xl font-medium transition-all ${plan.popular ? 'bg-primary hover:bg-red-600 text-white' : 'glass hover:bg-white/10'}`}>
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              { q: 'How does the AI email generation work?', a: 'Our AI uses advanced language models to understand your context and generate professional, personalized emails tailored to your needs.' },
              { q: 'Can I connect my existing Gmail account?', a: 'Yes! You can securely connect your Gmail account using OAuth 2.0 to send and receive emails directly through YantraMail AI.' },
              { q: 'Is there a free trial available?', a: 'Absolutely! Our Starter plan is completely free forever, so you can try all the basic features without any commitment.' },
              { q: 'What about data privacy?', a: 'We take privacy seriously. Your data is encrypted and never shared with third parties. We comply with GDPR and other privacy regulations.' },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <h3 className="text-lg font-semibold mb-2">{faq.q}</h3>
                <p className="text-white/60">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">
                Y
              </div>
              <span className="text-xl font-semibold gradient-text">YantraMail AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm text-white/40">© 2024 YantraMail AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
