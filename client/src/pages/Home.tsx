import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Check, TrendingUp, BarChart3, Target, Lightbulb, Download, Share2, Zap, Lock, Eye, Cloud } from "lucide-react";
import { useState } from "react";

/** Direct-download link to the Money Map Android APK (hosted on Google Drive). */
const APK_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1KR8gib6eWlhzEWYEVe3A_tfTypcplgop";

/**
 * Money Map Landing Page
 * Design: Modern Fintech Minimalism with Warm Teal Accents
 * Color Palette: Warm Teal (#00a896), Deep Slate (#1a3a3a), Soft Cream (#f9f7f4)
 */

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const features = [
    {
      icon: Zap,
      title: "Smart Expense Tracking",
      description: "Add, edit, and delete expenses in seconds. Smart category suggestions learn from your spending patterns.",
      benefits: ["Fast entry flow", "Auto-categorization", "Full expense history"]
    },
    {
      icon: BarChart3,
      title: "Dashboard Insights",
      description: "See your spending at a glance. View total spend, today's spend, monthly trends, and category breakdowns.",
      benefits: ["Real-time analytics", "Visual trends", "Quick filters"]
    },
    {
      icon: Target,
      title: "Budget Control",
      description: "Set monthly budgets and track progress. Get alerts when you're approaching limits.",
      benefits: ["Budget management", "Progress tracking", "Over-budget alerts"]
    },
    {
      icon: Lightbulb,
      title: "AI Assistant Guidance",
      description: "Get personalized spending insights. Ask for summaries, savings suggestions, and budget guidance.",
      benefits: ["Monthly summaries", "Savings tips", "Smart recommendations"]
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Track Expenses",
      description: "Log your spending quickly with smart category suggestions. Works even offline."
    },
    {
      step: "2",
      title: "Analyze Spending",
      description: "View detailed insights, trends, and category breakdowns. Understand your money habits."
    },
    {
      step: "3",
      title: "Improve Decisions",
      description: "Set budgets, get AI guidance, and make smarter financial choices."
    }
  ];

  const useCases = [
    {
      title: "Personal Finance",
      description: "Track daily expenses, set budgets, and build better money habits. Perfect for individuals who want clarity on their spending.",
      icon: "👤"
    },
    {
      title: "Small Business",
      description: "Monitor business expenses, categorize spending by department, and export reports for accounting. Ideal for shop owners and freelancers.",
      icon: "🏪"
    }
  ];

  const faqs = [
    {
      question: "Is this app suitable for personal use?",
      answer: "Absolutely! Money Map is designed for individuals who want to track personal expenses, set budgets, and build better money habits. Whether you're tracking daily coffee purchases or monthly subscriptions, Money Map makes it simple."
    },
    {
      question: "Can I track business expenses too?",
      answer: "Yes. Money Map includes a business mode that lets you switch between personal and business expense tracking. Perfect for freelancers, shop owners, and small business operators."
    },
    {
      question: "Can I export reports?",
      answer: "Yes. You can export filtered expense reports as PDF and save them to your device or share with others. Great for accounting, budgeting reviews, or sharing with accountants."
    },
    {
      question: "Can I customize categories?",
      answer: "Completely. Money Map comes with ready-to-use default categories, but you can create and edit custom categories to match your lifestyle or business needs."
    },
    {
      question: "Does it support multiple currencies?",
      answer: "Yes. Money Map supports multiple currencies, making it perfect for international users, travelers, or businesses operating in different markets."
    },
    {
      question: "Is it beginner-friendly?",
      answer: "Definitely. Money Map is designed with simplicity in mind. The interface is clean and intuitive, and the AI assistant helps guide you through best practices."
    },
    {
      question: "What about data security?",
      answer: "Your data is protected with bank-level encryption. Money Map uses industry-standard security practices to keep your financial information safe and private."
    },
    {
      question: "Does it work offline?",
      answer: "Yes. Money Map is built for reliable daily usage even with unstable internet. Your data syncs automatically when you're back online."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="font-semibold text-lg text-foreground">Money Map</span>
          </div>

          <Button asChild size="sm">
            <a href={APK_DOWNLOAD_URL} download>
              <Download className="w-4 h-4" />
              Download APK
            </a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                  Track Smarter.
                  <br />
                  <span className="text-primary">Spend Better.</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Smart expense tracking, powerful insights, and AI-powered guidance—all working together to give you control over your money.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-base">
                  <a href={APK_DOWNLOAD_URL} download>
                    <Download className="w-5 h-5" />
                    Download for Android
                  </a>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-8 border-t border-border">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">Bank-level security</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cloud className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">Works offline</span>
                </div>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663401855614/2RTu3yv5SerTVrUrjR2TPG/money-map-hero-dashboard-bXe7gVqcjU6FHkLVHyCNAz.webp"
                  alt="Money Map Dashboard"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-12 bg-secondary/50 border-y border-border">
        <div className="container">
          <p className="text-center text-lg font-semibold text-foreground">
            Designed for personal and small business expense tracking
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              Powerful Features, Simple Design
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to understand and control your spending
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="p-8 border-border hover:shadow-lg transition-shadow duration-300 bg-white"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {feature.description}
                      </p>
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit, bidx) => (
                          <li key={bidx} className="flex items-center gap-2 text-sm text-foreground">
                            <Check className="w-4 h-4 text-primary flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Illustration Section */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663401855614/2RTu3yv5SerTVrUrjR2TPG/money-map-features-illustration-hgKXcCjNAFFwQrYBezL297.webp"
                alt="Money Map Features"
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Everything Connected
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Smart tracking, analytics, budget control, and AI guidance work together seamlessly. Track your expenses, understand your patterns, and make smarter financial decisions.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  "Real-time expense tracking with smart suggestions",
                  "Deep analytics and spending insights",
                  "Budget management with progress tracking",
                  "AI-powered personalized guidance"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to take control of your finances
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, idx) => (
              <div key={idx} className="relative">
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-8 -right-4 w-8 h-8">
                    <ArrowRight className="w-full h-full text-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              Built for Everyone
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you're managing personal finances or running a small business
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, idx) => (
              <Card key={idx} className="p-12 border-border bg-white hover:shadow-lg transition-shadow duration-300">
                <div className="text-5xl mb-6">{useCase.icon}</div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  {useCase.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {useCase.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Budget & Reporting */}
      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Budget Tracking & Reports
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Set monthly budgets, track progress in real-time, and export detailed reports. Stay in control and share insights with others.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Smart Budget Management</h4>
                    <p className="text-muted-foreground">Set budgets by category and track usage with visual progress indicators.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Download className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Export as PDF</h4>
                    <p className="text-muted-foreground">Generate and download filtered expense reports for accounting and analysis.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Share2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Share Reports</h4>
                    <p className="text-muted-foreground">Share expense reports with accountants, partners, or team members.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663401855614/2RTu3yv5SerTVrUrjR2TPG/money-map-budget-tracking-ggauKpuoH4Y7pnasZsfkvM.webp"
                alt="Budget Tracking"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Insights Section */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              AI-Powered Insights
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get personalized guidance to help you spend smarter
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Monthly Summaries",
                description: "Get AI-generated summaries of your spending patterns and trends.",
                icon: "📊"
              },
              {
                title: "Savings Suggestions",
                description: "Receive personalized tips on how to reduce spending in specific categories.",
                icon: "💡"
              },
              {
                title: "Budget Guidance",
                description: "Get weekly guidance on budget management and spending decisions.",
                icon: "🎯"
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-8 border-border bg-white text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about Money Map
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <Card
                key={idx}
                className="border-border bg-white overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground pr-4">
                      {faq.question}
                    </h3>
                    <div className={`flex-shrink-0 w-6 h-6 flex items-center justify-center transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`}>
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  </div>
                  {expandedFaq === idx && (
                    <p className="mt-4 text-muted-foreground leading-relaxed border-t border-border pt-4">
                      {faq.answer}
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-primary/10 border-t border-border">
        <div className="container text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground">
              Ready to Take Control?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start tracking smarter and spending better today. Money Map is free to download and use.
            </p>
          </div>

          <Button asChild size="lg" className="text-base">
            <a href={APK_DOWNLOAD_URL} download>
              <Download className="w-5 h-5" />
              Download for Android
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                M
              </div>
              <span className="font-semibold text-foreground">Money Map</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Money Map. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
