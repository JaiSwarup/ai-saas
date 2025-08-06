interface LoginFormProps {
  formData: {
    email: string;
    password: string;
    rememberMe: boolean;
  };
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function LoginForm({
  formData,
  onInputChange,
  onSubmit,
}: LoginFormProps) {
  return (
    <form className="flex flex-col gap-6" onSubmit={onSubmit}>
      <div>
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          className="form-input"
          type="email"
          id="email"
          name="email"
          placeholder="you@email.com"
          autoComplete="username"
          value={formData.email}
          onChange={onInputChange}
          required
        />
      </div>

      <div>
        <label className="form-label" htmlFor="password">
          Password
        </label>
        <input
          className="form-input"
          type="password"
          id="password"
          name="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={formData.password}
          onChange={onInputChange}
          required
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center text-neutral-400 text-sm font-normal">
          <input
            type="checkbox"
            name="rememberMe"
            className="accent-blue-600 mr-2"
            checked={formData.rememberMe}
            onChange={onInputChange}
          />
          Remember me
        </label>
        <a
          href="#"
          className="text-blue-500 text-sm hover:underline transition-colors"
        >
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        className="mt-4 w-full bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold transition-colors"
      >
        Sign In
      </button>
    </form>
  );
}
