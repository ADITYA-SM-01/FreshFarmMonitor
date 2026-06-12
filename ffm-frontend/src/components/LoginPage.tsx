import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, User, Mail, Shield, ArrowRight, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface LoginPageProps {
  onLogin: (credentials: { email: string; username: string; productId: string }) => void;
  onRegister?: () => void; // Optional callback for registration
  onBack?: () => void; // Optional callback to go back to welcome page
}

export const LoginPage = ({ onLogin, onRegister, onBack }: LoginPageProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    productId: "",
    password: ""
  });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('http://localhost:8090/req/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, password: formData.password })
      });
      if (!res.ok) {
        setError('Invalid email or password.');
        return;
      }
      const userInfo = await res.json();
      onLogin(userInfo);
    } catch (err) {
      setError('Login failed. Please try again.');
      console.error('Login error:', err);
    }
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="min-h-screen gradient-earth flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-white rounded-full animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-accent rounded-full animate-float" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Header */}
        {/* Back Button */}
      {onBack && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-6 left-6"
        >
          <Button
            variant="ghost"
            className="text-white hover:bg-white/10"
            onClick={onBack}
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back
          </Button>
        </motion.div>
      )}

      <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex justify-center mb-4"
          >
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center shadow-strong">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/80">Access your onion monitoring dashboard</p>
        </div>

        {/* Login Form */}
        <Card className="bg-white/90 backdrop-blur-md shadow-strong border border-primary/20 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-primary">
              Farm Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-100 text-red-700 p-2 rounded mb-2 text-center">
                  {error}
                </div>
              )}
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="farmer@example.com"
                    value={formData.email}
                    onChange={handleInputChange("email")}
                    className="pl-10 h-12 border-2 border-border/50 focus:border-primary rounded-xl"
                    required
                  />
                </div>
              </div>

              {/* Username */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-foreground font-medium">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Your username"
                    value={formData.username}
                    onChange={handleInputChange("username")}
                    className="pl-10 h-12 border-2 border-border/50 focus:border-primary rounded-xl"
                    required
                  />
                </div>
              </div>

              {/* Product ID */}
              <div className="space-y-2">
                <Label htmlFor="productId" className="text-foreground font-medium">
                  Product ID
                </Label>
                <div className="relative">
                  <Shield className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="productId"
                    type="text"
                    placeholder="OG-XXXX-XXXX"
                    value={formData.productId}
                    onChange={handleInputChange("productId")}
                    className="pl-10 h-12 border-2 border-border/50 focus:border-primary rounded-xl"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange("password")}
                    className="pr-12 h-12 border-2 border-border/50 focus:border-primary rounded-xl"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 w-5 h-5 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full h-12 gradient-primary text-white font-semibold rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-[1.02]"
              >
                Access Dashboard
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>

            {/* Not a Customer Yet? */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground mb-3">
                Not a customer yet?
              </p>
              <Button
                variant="outline"
                onClick={onRegister}
                className="w-full h-12 border-2 border-primary/40 text-primary font-medium rounded-xl hover:bg-primary hover:text-white transition-all"
              >
                <UserPlus className="mr-2 w-5 h-5" />
                Register Now
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-white/70 text-sm">
          <p>Protected by OnionGuard Security</p>
        </div>
      </motion.div>
    </div>
  );
};
