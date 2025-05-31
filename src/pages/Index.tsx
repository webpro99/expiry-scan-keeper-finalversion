
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Clock, Bell, BarChart3, Shield, Globe, Users, Building } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');

  const content = {
    ar: {
      title: "مدير تواريخ الانتهاء الذكي",
      subtitle: "راقب تواريخ انتهاء منتجاتك بسهولة باستخدام الذكاء الاصطناعي",
      description: "اسكن صورة لأي منتج واحصل على تاريخ الانتهاء فورًا، مع تنبيهات ذكية لتجنب التلف",
      getStarted: "ابدأ الآن",
      login: "تسجيل الدخول",
      features: "المميزات",
      pricing: "الأسعار",
      contact: "تواصل معنا",
      hero: {
        title: "لا تدع منتجاتك تنتهي صلاحيتها",
        subtitle: "تحليل ذكي للصور • تنبيهات فورية • إدارة شاملة",
        cta: "جرب مجانًا"
      },
      featuresList: [
        {
          icon: Camera,
          title: "تحليل الصور بالذكاء الاصطناعي",
          description: "اسكن صورة المنتج واحصل على تاريخ الانتهاء فورًا"
        },
        {
          icon: Bell,
          title: "تنبيهات ذكية",
          description: "احصل على إشعارات بالبريد قبل انتهاء صلاحية منتجاتك"
        },
        {
          icon: BarChart3,
          title: "لوحة تحكم شاملة",
          description: "راقب جميع منتجاتك وحالة صلاحيتها في مكان واحد"
        },
        {
          icon: Clock,
          title: "حساب المدة المتبقية",
          description: "اعرف بالضبط كم يوم متبقي على انتهاء كل منتج"
        },
        {
          icon: Shield,
          title: "حماية البيانات",
          description: "بياناتك محمية ومشفرة بأعلى معايير الأمان"
        },
        {
          icon: Globe,
          title: "دعم اللغتين",
          description: "واجهة باللغتين العربية والإنجليزية"
        }
      ],
      accountTypes: {
        title: "اختر نوع حسابك",
        individual: {
          title: "حساب فردي",
          description: "للأفراد والعائلات",
          features: ["تخزين 50 منتج", "تنبيهات بالبريد", "تحليل الصور", "دعم فني"]
        },
        restaurant: {
          title: "حساب مطعم",
          description: "للمطاعم والمؤسسات",
          features: ["تخزين غير محدود", "تقارير PDF/Excel", "إدارة متعددة المستخدمين", "دعم مخصص"]
        }
      }
    },
    en: {
      title: "Smart Expiry Date Manager",
      subtitle: "Monitor your product expiration dates easily with AI",
      description: "Scan any product image and get expiration date instantly, with smart alerts to avoid spoilage",
      getStarted: "Get Started",
      login: "Login",
      features: "Features",
      pricing: "Pricing", 
      contact: "Contact",
      hero: {
        title: "Never Let Your Products Expire",
        subtitle: "Smart Image Analysis • Instant Alerts • Complete Management",
        cta: "Try Free"
      },
      featuresList: [
        {
          icon: Camera,
          title: "AI Image Analysis",
          description: "Scan product images and get expiration dates instantly"
        },
        {
          icon: Bell,
          title: "Smart Notifications",
          description: "Get email alerts before your products expire"
        },
        {
          icon: BarChart3,
          title: "Complete Dashboard",
          description: "Monitor all your products and their status in one place"
        },
        {
          icon: Clock,
          title: "Time Remaining Calculator",
          description: "Know exactly how many days left for each product"
        },
        {
          icon: Shield,
          title: "Data Protection",
          description: "Your data is protected and encrypted with highest security standards"
        },
        {
          icon: Globe,
          title: "Bilingual Support",
          description: "Interface in both Arabic and English"
        }
      ],
      accountTypes: {
        title: "Choose Your Account Type",
        individual: {
          title: "Individual Account",
          description: "For individuals and families",
          features: ["Store 50 products", "Email alerts", "Image analysis", "Technical support"]
        },
        restaurant: {
          title: "Restaurant Account", 
          description: "For restaurants and businesses",
          features: ["Unlimited storage", "PDF/Excel reports", "Multi-user management", "Custom support"]
        }
      }
    }
  };

  const t = content[language];

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Clock className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">{t.title}</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">
                {t.features}
              </a>
              <a href="#pricing" className="text-gray-600 hover:text-blue-600 transition-colors">
                {t.pricing}
              </a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                {t.contact}
              </a>
              <Button variant="outline" asChild>
                <Link to="/auth">{t.login}</Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="ml-2"
              >
                {language === 'ar' ? 'EN' : 'عربي'}
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {t.hero.title}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <Link to="/auth">{t.hero.cta}</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3">
              {t.features}
            </Button>
          </div>
        </div>
      </section>

      {/* Account Types Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            {t.accountTypes.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-2xl">{t.accountTypes.individual.title}</CardTitle>
                <CardDescription className="text-lg">
                  {t.accountTypes.individual.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {t.accountTypes.individual.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" asChild>
                  <Link to="/auth?type=individual">{t.getStarted}</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Building className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-2xl">{t.accountTypes.restaurant.title}</CardTitle>
                <CardDescription className="text-lg">
                  {t.accountTypes.restaurant.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {t.accountTypes.restaurant.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-green-600 hover:bg-green-700" asChild>
                  <Link to="/auth?type=restaurant">{t.getStarted}</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            {t.features}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.featuresList.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <feature.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            {language === 'ar' ? 'جرب النظام مجانًا الآن' : 'Try the System for Free Now'}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {language === 'ar' 
              ? 'ابدأ بتجربة مجانية لمدة أسبوع بدون أي التزامات'
              : 'Start with a free trial for one week with no commitments'
            }
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-3" asChild>
            <Link to="/auth">{t.getStarted}</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Clock className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold">{t.title}</span>
          </div>
          <p className="text-gray-400 mb-6">{t.subtitle}</p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">{t.features}</a>
            <a href="#" className="hover:text-white transition-colors">{t.pricing}</a>
            <a href="#" className="hover:text-white transition-colors">{t.contact}</a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-gray-400 text-sm">
            <p>&copy; 2024 {t.title}. {language === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
