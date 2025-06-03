import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Building, Camera, Calendar, Shield, ArrowRight, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/components/AuthProvider";
import { useEffect, useState } from "react";
import LandingHeader from "@/components/LandingHeader";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [language, setLanguage] = useState('ar');
  const [theme, setTheme] = useState('light');

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  // Apply theme to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen gradient-bg">
      <LandingHeader 
        language={language}
        theme={theme}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
      />
      
      {/* Hero Section - Added top padding to account for fixed header */}
      <section className="relative py-20 px-4 overflow-hidden pt-32">
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16 [mask-image:radial-gradient(white,transparent_70%)]" />
        <div className="container mx-auto text-center relative">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-xl">
              <Clock className="h-16 w-16 text-white" />
            </div>
          </div>
          <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              إدارة تواريخ الانتهاء
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              تطبيق ذكي لتتبع تواريخ انتهاء صلاحية المنتجات باستخدام الذكاء الاصطناعي
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg text-lg px-8 py-6">
                <Link to="/auth?type=individual">
                  <Users className="mr-2 h-5 w-5" />
                  حساب فردي
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="glass-effect border-2 text-lg px-8 py-6 hover:bg-white/20">
                <Link to="/auth?type=restaurant">
                  <Building className="mr-2 h-5 w-5" />
                  حساب مطعم
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              المميزات الرئيسية
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              اكتشف كيف يمكن لتطبيقنا أن يساعدك في إدارة منتجاتك بذكاء
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-effect card-hover border-0 shadow-xl">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl w-fit">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">تحليل الصور بالذكاء الاصطناعي</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  التقط صورة للمنتج وسيقوم الذكاء الاصطناعي بتحليلها واستخراج المعلومات المهمة تلقائياً
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-effect card-hover border-0 shadow-xl">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl w-fit">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">تتبع تواريخ الانتهاء</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  احصل على تنبيهات مبكرة قبل انتهاء صلاحية المنتجات لتجنب الهدر والخسائر
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="glass-effect card-hover border-0 shadow-xl">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl w-fit">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">أمان وخصوصية</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  بياناتك محمية ومُشفّرة، ولا يمكن لأحد الوصول إليها سواك
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800" />
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16" />
        <div className="container mx-auto text-center relative text-white">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex justify-center mb-6">
              <Sparkles className="h-12 w-12 text-yellow-300" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              ابدأ في إدارة منتجاتك اليوم
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">
              انضم إلى آلاف المستخدمين الذين يوفرون المال ويقللون الهدر
            </p>
            <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 shadow-xl text-lg px-8 py-6">
              <Link to="/auth">
                إنشاء حساب مجاني
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
