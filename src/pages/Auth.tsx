import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clock, Users, Building, ArrowRight } from "lucide-react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const initialAccountType = searchParams.get('type') as 'individual' | 'restaurant' || 'individual';
  
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [isLogin, setIsLogin] = useState(true);
  const [accountType, setAccountType] = useState<'individual' | 'restaurant'>(initialAccountType);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: ''
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const content = {
    ar: {
      login: "تسجيل الدخول",
      signup: "إنشاء حساب جديد",
      loginTitle: "أهلاً بك مرة أخرى",
      signupTitle: "أنشئ حسابك الآن",
      loginDesc: "سجل دخولك للوصول إلى حسابك",
      signupDesc: "ابدأ رحلتك في إدارة تواريخ الانتهاء",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      name: "الاسم الكامل",
      phone: "رقم الجوال",
      loginBtn: "دخول",
      signupBtn: "إنشاء الحساب",
      switchToSignup: "ليس لديك حساب؟",
      switchToLogin: "لديك حساب؟",
      accountType: "نوع الحساب",
      individual: "حساب فردي",
      restaurant: "حساب مطعم",
      backToHome: "العودة للرئيسية"
    },
    en: {
      login: "Login",
      signup: "Create New Account",
      loginTitle: "Welcome Back",
      signupTitle: "Create Your Account",
      loginDesc: "Login to access your account",
      signupDesc: "Start your journey in managing expiry dates",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      name: "Full Name",
      phone: "Phone Number",
      loginBtn: "Login",
      signupBtn: "Create Account",
      switchToSignup: "Don't have an account?",
      switchToLogin: "Have an account?",
      accountType: "Account Type",
      individual: "Individual Account",
      restaurant: "Restaurant Account",
      backToHome: "Back to Home"
    }
  };

  const t = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        console.log('Attempting login...');
        const { error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (error) {
          console.error('Login error:', error);
          if (error.message.includes('Invalid login credentials')) {
            toast.error(language === 'ar' ? 'بيانات تسجيل الدخول غير صحيحة' : 'Invalid login credentials');
          } else {
            toast.error(error.message);
          }
          return;
        }
        
        toast.success(language === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Login successful');
        navigate('/dashboard');
      } else {
        // Validation
        if (formData.password !== formData.confirmPassword) {
          toast.error(language === 'ar' ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
          return;
        }

        if (formData.password.length < 6) {
          toast.error(language === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
          return;
        }

        if (!formData.name.trim()) {
          toast.error(language === 'ar' ? 'الاسم مطلوب' : 'Name is required');
          return;
        }

        console.log('Attempting signup with:', {
          email: formData.email,
          name: formData.name,
          phone: formData.phone,
          user_type: accountType
        });

        // Sign up the user with metadata
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              name: formData.name,
              phone: formData.phone,
              user_type: accountType,
            }
          }
        });

        if (signUpError) {
          console.error('Signup error:', signUpError);
          
          if (signUpError.message.includes('User already registered')) {
            toast.error(language === 'ar' ? 'هذا البريد الإلكتروني مسجل مسبقاً' : 'This email is already registered');
          } else if (signUpError.message.includes('Invalid email')) {
            toast.error(language === 'ar' ? 'البريد الإلكتروني غير صحيح' : 'Invalid email address');
          } else if (signUpError.message.includes('Password')) {
            toast.error(language === 'ar' ? 'كلمة المرور ضعيفة' : 'Password is too weak');
          } else {
            toast.error(signUpError.message);
          }
          return;
        }

        console.log('Signup successful:', signUpData);

        // Check if user was created successfully
        if (signUpData.user) {
          toast.success(language === 'ar' ? 'تم إنشاء الحساب بنجاح!' : 'Account created successfully!');
          
          // If there's a session, redirect to dashboard
          if (signUpData.session) {
            console.log('User signed up and logged in automatically');
            navigate('/dashboard');
          } else {
            // If no session (email confirmation required), let user know
            toast.success(language === 'ar' ? 'يرجى تأكيد البريد الإلكتروني ثم تسجيل الدخول' : 'Please confirm your email and then sign in');
            setIsLogin(true);
          }
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      toast.error(error.message || (language === 'ar' ? 'حدث خطأ غير متوقع' : 'An unexpected error occurred'));
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="container mx-auto mb-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors">
            <Clock className="h-6 w-6" />
            <span className="font-semibold">{t.backToHome}</span>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          >
            {language === 'ar' ? 'EN' : 'عربي'}
          </Button>
        </div>
      </div>

      <div className="container mx-auto max-w-md">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              {isLogin ? t.loginTitle : t.signupTitle}
            </CardTitle>
            <CardDescription>
              {isLogin ? t.loginDesc : t.signupDesc}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Account Type Selection (only for signup) */}
              {!isLogin && (
                <div className="space-y-2">
                  <Label>{t.accountType}</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant={accountType === 'individual' ? 'default' : 'outline'}
                      className="h-20 flex-col space-y-2"
                      onClick={() => setAccountType('individual')}
                    >
                      <Users className="h-5 w-5" />
                      <span className="text-sm">{t.individual}</span>
                    </Button>
                    <Button
                      type="button"
                      variant={accountType === 'restaurant' ? 'default' : 'outline'}
                      className="h-20 flex-col space-y-2"
                      onClick={() => setAccountType('restaurant')}
                    >
                      <Building className="h-5 w-5" />
                      <span className="text-sm">{t.restaurant}</span>
                    </Button>
                  </div>
                </div>
              )}

              {/* Name (only for signup) */}
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">{t.name}</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                  />
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">{t.email}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                  placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                />
              </div>

              {/* Phone (only for signup) */}
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="phone">{t.phone}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder={language === 'ar' ? 'أدخل رقم جوالك' : 'Enter your phone number'}
                  />
                </div>
              )}

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">{t.password}</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  required
                  placeholder={language === 'ar' ? 'أدخل كلمة المرور' : 'Enter your password'}
                  minLength={6}
                />
              </div>

              {/* Confirm Password (only for signup) */}
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t.confirmPassword}</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    required
                    placeholder={language === 'ar' ? 'أعد إدخال كلمة المرور' : 'Confirm your password'}
                    minLength={6}
                  />
                </div>
              )}

              {/* Submit Button */}
              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <>
                    {isLogin ? t.loginBtn : t.signupBtn}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>

            {/* Switch between Login/Signup */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {isLogin ? t.switchToSignup : t.switchToLogin}
              </p>
              <Button
                variant="link"
                className="mt-1"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? t.signup : t.login}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
