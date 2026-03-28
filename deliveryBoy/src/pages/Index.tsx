import { Link } from 'react-router-dom';
import {
  Bike,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  Clock,
  Shield,
  Star,
  Users,
} from 'lucide-react';

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
};

type Stat = {
  value: string;
  label: string;
};

const Index = () => {
  const features: Feature[] = [
    {
      icon: IndianRupee,
      title: 'Earn More',
      description: 'Competitive pay with bonuses & tips',
    },
    {
      icon: Clock,
      title: 'Flexible Hours',
      description: 'Work when you want, as much as you want',
    },
    {
      icon: Shield,
      title: 'Insurance',
      description: 'Comprehensive coverage while you deliver',
    },
    {
      icon: Star,
      title: 'Weekly Payouts',
      description: 'Get paid every week, no delays',
    },
  ];

  const stats: Stat[] = [
    { value: '10K+', label: 'Active Partners' },
    { value: '50K+', label: 'Daily Deliveries' },
    { value: '₹25K', label: 'Avg Monthly Earnings' },
    { value: '4.8', label: 'Partner Rating' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Bike className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">DeliverEase</span>
          </div>

          <nav className="flex items-center gap-3" aria-label="Primary">
          

            <Link to="/auth">
              <button
                type="button"
                className="px-4 py-2 rounded-md gradient-primary text-primary-foreground flex items-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                Login
              </button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">
              Join 10,000+ delivery partners
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground max-w-4xl mx-auto leading-tight">
            Deliver Happiness,{''}
              Earn Freedom
            
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-6">
            Be your own boss. Set your own schedule. Deliver food and earn money
            on your terms with DeliverEase.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link to="/auth">
              <button
                type="button"
                className="h-14 px-8 text-lg rounded-md gradient-primary shadow-lg shadow-primary/30 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                Start Earning Today
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>

            <button
              type="button"
              className="h-14 px-8 text-lg rounded-md border hover:bg-muted transition focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Why Partner With Us?
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              We provide everything you need to succeed as a delivery partner
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg hover:border-primary/30 transition-all group"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:gradient-primary group-hover:shadow-lg transition-all">
                    <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="gradient-dark rounded-3xl p-8 md:p-16 text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>

            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Join thousands of delivery partners who are already earning with
              DeliverEase. Sign up takes less than 5 minutes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth">
                <button
                  type="button"
                  className="h-14 px-8 text-lg rounded-md bg-secondary text-secondary-foreground flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                  Create Your Account
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8 text-primary-foreground/70 text-sm flex-wrap">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Free to join
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                No commitments
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Start earning today
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Bike className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold">DeliverEase</span>
          </div>

          <p className="text-muted-foreground text-sm">
            © 2024 DeliverEase. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
