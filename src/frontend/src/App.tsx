import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, FileText, BarChart3, Gamepad2, MessageSquare, Settings, LogIn, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import DashboardTab from './tabs/DashboardTab';
import NotesTab from './tabs/NotesTab';
import TrackerTab from './tabs/TrackerTab';
import GamesTab from './tabs/GamesTab';
import AssistantTab from './tabs/AssistantTab';
import SettingsTab from './tabs/SettingsTab';
import AmbientBackground from './components/AmbientBackground';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  return (
    <div className="min-h-screen bg-background relative">
      <AmbientBackground />
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-xl supports-[backdrop-filter]:bg-card/70 shadow-sm transition-all duration-300">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-glow transition-all duration-300 hover:shadow-glow-lg hover:scale-110">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Productivity Hub
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  {identity.getPrincipal().toString().slice(0, 8)}...
                </span>
                <Button 
                  onClick={clear} 
                  variant="outline" 
                  size="sm"
                  className="transition-all duration-200 hover:scale-105 hover:shadow-md"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button 
                onClick={login} 
                disabled={isLoggingIn} 
                size="sm"
                className="transition-all duration-200 hover:scale-105 hover:shadow-glow"
              >
                <LogIn className="h-4 w-4 mr-2" />
                {isLoggingIn ? 'Connecting...' : 'Login'}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 mb-8 h-auto p-1 bg-card/50 backdrop-blur-sm shadow-soft">
            <TabsTrigger 
              value="dashboard" 
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 transition-all duration-200 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow hover:scale-105"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger 
              value="notes" 
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 transition-all duration-200 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow hover:scale-105"
            >
              <FileText className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Notes</span>
            </TabsTrigger>
            <TabsTrigger 
              value="tracker" 
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 transition-all duration-200 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow hover:scale-105"
            >
              <BarChart3 className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Tracker</span>
            </TabsTrigger>
            <TabsTrigger 
              value="games" 
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 transition-all duration-200 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow hover:scale-105"
            >
              <Gamepad2 className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Games</span>
            </TabsTrigger>
            <TabsTrigger 
              value="assistant" 
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 transition-all duration-200 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow hover:scale-105"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Assistant</span>
            </TabsTrigger>
            <TabsTrigger 
              value="settings" 
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 transition-all duration-200 data-[state=active]:bg-gradient-to-br data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow hover:scale-105"
            >
              <Settings className="h-4 w-4" />
              <span className="text-xs sm:text-sm">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-0 animate-fade-in">
            <DashboardTab />
          </TabsContent>
          
          <TabsContent value="notes" className="mt-0 animate-fade-in">
            <NotesTab />
          </TabsContent>
          
          <TabsContent value="tracker" className="mt-0 animate-fade-in">
            <TrackerTab />
          </TabsContent>
          
          <TabsContent value="games" className="mt-0 animate-fade-in">
            <GamesTab />
          </TabsContent>
          
          <TabsContent value="assistant" className="mt-0 animate-fade-in">
            <AssistantTab />
          </TabsContent>
          
          <TabsContent value="settings" className="mt-0 animate-fade-in">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12 bg-card/50 backdrop-blur-sm">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:underline transition-all duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
