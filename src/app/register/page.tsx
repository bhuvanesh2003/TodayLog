import { OAuthButtons } from "@/app/login/oauth-buttons";
import { RegisterForm } from "./register-form";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Create account</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Join Todaylog and start sharing your daily progress.
        </p>
      </div>
      <OAuthButtons />
      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-zinc-200 dark:border-zinc-700" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-zinc-50 px-2 text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
            Or register with email
          </span>
        </div>
      </div>
      <RegisterForm />
    </div>
  );
}
