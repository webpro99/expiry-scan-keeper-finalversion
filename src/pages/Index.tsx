
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Building, Camera, Calendar, Shield, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/components/AuthProvider";
import { useEffect } from "react";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Clock className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            إدارة تواريخ الانتهاء
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            تطبيق ذكي لتتبع تواريخ انتهاء صلاحية المنتجات باستخدام الذكاء الاصطناعي
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link to="/auth?type=individual">
                <Users className="mr-2 h-5 w-5" />
                حساب فردي
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/auth?type=restaurant">
                <Building className="mr-2 h-5 w-5" />
                حساب مطعم
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            المميزات الرئيسية
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Camera className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>تحليل الصور بالذكاء الاصطناعي</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  التقط صورة للمنتج وسيقوم الذكاء الاصطناعي بتحليلها واستخراج المعلومات المهمة تلقائياً
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Calendar className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>تتبع تواريخ الانتهاء</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  احصل على تنبيهات مبكرة قبل انتهاء صلاحية المنتجات لتجنب الهدر والخسائر
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>أمان وخصوصية</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  بياناتك محمية ومُشفّرة، ولا يمكن لأحد الوصول إليها سواك
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            ابدأ في إدارة منتجاتك اليوم
          </h2>
          <p className="text-xl mb-8 opacity-90">
            انضم إلى آلاف المستخدمين الذين يوفرون المال ويقللون الهدر
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/auth">
              إنشاء حساب مجاني
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
