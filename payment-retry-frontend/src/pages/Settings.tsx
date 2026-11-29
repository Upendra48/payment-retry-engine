function Settings() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "Same origin";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Frontend connection configuration for this environment.
        </p>
      </div>

      <section className="max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="font-semibold text-white">Backend API</h2>
        <dl className="mt-5 space-y-4">
          <div>
            <dt className="text-sm text-zinc-500">API base URL</dt>
            <dd className="mt-1 break-all font-mono text-sm text-zinc-200">
              {apiBaseUrl}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-zinc-500">Configuration</dt>
            <dd className="mt-1 text-sm text-zinc-300">
              Set <code className="text-blue-300">VITE_API_BASE_URL</code> in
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
