import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <Card variant="outlined" padding="large" className="w-16 h-16 flex items-center justify-center">
            <span className="text-3xl font-bold">D</span>
          </Card>
        </div>

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Join Diem</h1>
          <p className="text-text-secondary">
            Enter your email to get started
          </p>
        </div>

        {/* Form */}
        <Card variant="outlined" padding="large">
          <form className="space-y-6">
            <Input
              label="EMAIL ADDRESS"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
            />

            <Button size="large" fullWidth>
              CONTINUE
            </Button>
          </form>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-text-muted">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
} 