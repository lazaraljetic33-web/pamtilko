import { Link, useLocation } from "wouter";

export function NavigationHeader() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Dashboard", icon: "fas fa-tachometer-alt" },
    { href: "/study", label: "Učenje", icon: "fas fa-book-open" },
    { href: "/quiz", label: "Quiz", icon: "fas fa-question-circle" },
    { href: "/progress", label: "Napredak", icon: "fas fa-chart-line" }
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-graduation-cap text-white text-xl"></i>
              </div>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Ustavno Pravo BiH</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                data-testid={`link-${item.label.toLowerCase()}`}
              >
                <a 
                  className={`transition-colors pb-1 ${
                    location === item.href 
                      ? "text-primary font-medium border-b-2 border-primary" 
                      : "text-gray-600 hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-primary" data-testid="button-settings">
              <i className="fas fa-cog"></i>
            </button>
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
