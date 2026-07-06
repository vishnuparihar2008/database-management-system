const LoginSidePanel = () => {
  return (
    <div className="hidden md:flex w-1/2 bg-rose-950 relative overflow-hidden border-r border-slate-200">
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-rose-500/20 rounded-full blur-3xl"></div>
      <div className="relative z-10 flex flex-col items-start justify-center p-12 lg:p-20 w-full h-full">
        <h1 className="text-4xl lg:text-5xl font-medium text-white mb-6 leading-tight tracking-tight">
          Library
          <br />
          Management System
        </h1>
        <p className="text-slate-400 text-lg max-w-md leading-relaxed">
            Welcome to the Library Management System. Please select your portal to securely access the system and manage your library activities.
        </p>
      </div>
    </div>
  );
};

export default LoginSidePanel;
