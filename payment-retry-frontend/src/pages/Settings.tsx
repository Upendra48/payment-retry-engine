function Settings() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "Same origin";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Frontend connection configuration for this environment.
        </p>
      </div>

      <section className="max-w-2xl rounded-xl border border-border bg-card p-5">
        <h2 className="font-heading font-semibold text-card-foreground">Backend API</h2>
        <dl className="mt-5 space-y-4">
          <div>
            <dt className="font-heading text-sm font-medium text-muted-foreground">API base URL</dt>
            <dd className="mt-1 break-all font-mono text-sm text-card-foreground">
              {apiBaseUrl}
            </dd>
          </div>
          <div>
            <dt className="font-heading text-sm font-medium text-muted-foreground">Configuration</dt>
            <dd className="mt-1 text-sm text-card-foreground">
              Set <code className="text-primary">VITE_API_BASE_URL</code> in
              the frontend environment file and restart the development server
              to change this value.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

export default Settings;
