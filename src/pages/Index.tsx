import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { 
  Zap, 
  Cpu, 
  HardDrive, 
  Battery, 
  Thermometer, 
  Monitor, 
  Gamepad2, 
  Settings, 
  Activity,
  Trash2,
  Rocket,
  Shield,
  Eye,
  EyeOff,
  Play,
  Plus
} from 'lucide-react';

interface SystemInfo {
  cpu: {
    model: string;
    cores: number;
    clockSpeed: string;
    usage: number;
    temperature: number;
  };
  gpu: {
    model: string;
    usage: number;
    temperature: number;
  };
  ram: {
    total: number;
    used: number;
    free: number;
  };
  storage: {
    internal: { total: number; used: number };
    external: { total: number; used: number };
  };
  battery: {
    percentage: number;
    temperature: number;
    status: string;
  };
  device: {
    model: string;
    os: string;
    version: string;
  };
}

interface Game {
  id: string;
  name: string;
  icon: string;
  isOptimized: boolean;
  lastPlayed: string;
}

export default function FPSBoosterApp() {
  const [isBoostActive, setIsBoostActive] = useState(false);
  const [fpsOverlay, setFpsOverlay] = useState(false);
  const [currentFPS, setCurrentFPS] = useState(60);
  const [boostProgress, setBoostProgress] = useState(0);
  const [systemInfo, setSystemInfo] = useState<SystemInfo>({
    cpu: {
      model: 'Snapdragon 8 Gen 3',
      cores: 8,
      clockSpeed: '3.2 GHz',
      usage: 45,
      temperature: 38
    },
    gpu: {
      model: 'Adreno 750',
      usage: 62,
      temperature: 42
    },
    ram: {
      total: 12,
      used: 7.2,
      free: 4.8
    },
    storage: {
      internal: { total: 256, used: 128 },
      external: { total: 128, used: 64 }
    },
    battery: {
      percentage: 78,
      temperature: 32,
      status: 'Good'
    },
    device: {
      model: 'Gaming Phone Pro',
      os: 'Android',
      version: '14.0'
    }
  });

  const [games, setGames] = useState<Game[]>([
    { id: '1', name: 'PUBG Mobile', icon: '🎮', isOptimized: true, lastPlayed: '2 hours ago' },
    { id: '2', name: 'Call of Duty Mobile', icon: '🔫', isOptimized: true, lastPlayed: '1 day ago' },
    { id: '3', name: 'Genshin Impact', icon: '⚔️', isOptimized: false, lastPlayed: '3 days ago' },
    { id: '4', name: 'Minecraft', icon: '🧱', isOptimized: true, lastPlayed: '5 hours ago' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemInfo(prev => ({
        ...prev,
        cpu: {
          ...prev.cpu,
          usage: Math.max(20, Math.min(90, prev.cpu.usage + (Math.random() - 0.5) * 10)),
          temperature: Math.max(30, Math.min(50, prev.cpu.temperature + (Math.random() - 0.5) * 2))
        },
        gpu: {
          ...prev.gpu,
          usage: Math.max(10, Math.min(95, prev.gpu.usage + (Math.random() - 0.5) * 15))
        },
        ram: {
          ...prev.ram,
          used: Math.max(4, Math.min(11, prev.ram.used + (Math.random() - 0.5) * 0.5))
        }
      }));
      
      if (fpsOverlay) {
        setCurrentFPS(Math.max(30, Math.min(120, currentFPS + (Math.random() - 0.5) * 10)));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [fpsOverlay, currentFPS]);

  const handleBoost = async () => {
    setIsBoostActive(true);
    setBoostProgress(0);
    
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setBoostProgress(i);
    }
    
    setSystemInfo(prev => ({
      ...prev,
      cpu: { ...prev.cpu, usage: Math.max(20, prev.cpu.usage - 15) },
      gpu: { ...prev.gpu, usage: Math.max(10, prev.gpu.usage - 20) },
      ram: { ...prev.ram, used: Math.max(3, prev.ram.used - 2) }
    }));
    
    setTimeout(() => setIsBoostActive(false), 1000);
  };

  const launchGame = (gameId: string) => {
    setGames(prev => prev.map(game => 
      game.id === gameId 
        ? { ...game, isOptimized: true, lastPlayed: 'Just now' }
        : game
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      {fpsOverlay && (
        <div className="fixed top-4 right-4 z-50 bg-black/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-green-500/50">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-green-400 font-mono font-bold">{Math.round(currentFPS)} FPS</span>
          </div>
        </div>
      )}

      <div className="container mx-auto p-4 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            FPS Booster Pro
          </h1>
          <p className="text-gray-300">Ultimate Gaming Performance Optimizer</p>
        </div>

        <Tabs defaultValue="boost" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6 bg-black/20 backdrop-blur-sm">
            <TabsTrigger value="boost" className="data-[state=active]:bg-blue-600/80">
              <Zap className="w-4 h-4 mr-2" />
              Boost
            </TabsTrigger>
            <TabsTrigger value="info" className="data-[state=active]:bg-purple-600/80">
              <Cpu className="w-4 h-4 mr-2" />
              Info
            </TabsTrigger>
            <TabsTrigger value="games" className="data-[state=active]:bg-green-600/80">
              <Gamepad2 className="w-4 h-4 mr-2" />
              Games
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-orange-600/80">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="boost">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-black/20 backdrop-blur-sm border-blue-500/30 col-span-full">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-blue-400">Performance Boost</CardTitle>
                  <CardDescription className="text-gray-300">
                    One-tap optimization for maximum gaming performance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-center">
                    <Button
                      onClick={handleBoost}
                      disabled={isBoostActive}
                      size="lg"
                      className="w-48 h-16 text-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-2 border-blue-400/50 shadow-lg shadow-blue-500/25"
                    >
                      {isBoostActive ? (
                        <>
                          <Rocket className="w-6 h-6 mr-2 animate-pulse" />
                          Boosting...
                        </>
                      ) : (
                        <>
                          <Zap className="w-6 h-6 mr-2" />
                          BOOST NOW
                        </>
                      )}
                    </Button>
                  </div>
                  
                  {isBoostActive && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Optimization Progress</span>
                        <span>{boostProgress}%</span>
                      </div>
                      <Progress value={boostProgress} className="h-2" />
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    System Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">CPU Usage</span>
                    <div className="flex items-center gap-2">
                      <Progress value={systemInfo.cpu.usage} className="w-20 h-2" />
                      <span className="text-sm font-mono">{systemInfo.cpu.usage.toFixed(0)}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">GPU Usage</span>
                    <div className="flex items-center gap-2">
                      <Progress value={systemInfo.gpu.usage} className="w-20 h-2" />
                      <span className="text-sm font-mono">{systemInfo.gpu.usage.toFixed(0)}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">RAM Usage</span>
                    <div className="flex items-center gap-2">
                      <Progress value={(systemInfo.ram.used / systemInfo.ram.total) * 100} className="w-20 h-2" />
                      <span className="text-sm font-mono">{((systemInfo.ram.used / systemInfo.ram.total) * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-purple-400 flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start border-red-500/50 text-red-400 hover:bg-red-500/10">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear Background Apps
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-blue-500/50 text-blue-400 hover:bg-blue-500/10">
                    <Monitor className="w-4 h-4 mr-2" />
                    Free RAM Memory
                  </Button>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {fpsOverlay ? <Eye className="w-4 h-4 text-green-400" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                      <span className="text-sm">FPS Overlay</span>
                    </div>
                    <Switch
                      checked={fpsOverlay}
                      onCheckedChange={setFpsOverlay}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="info">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-black/20 backdrop-blur-sm border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-blue-400 flex items-center">
                    <Cpu className="w-5 h-5 mr-2" />
                    CPU
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-400">Model</div>
                    <div className="font-mono text-sm">{systemInfo.cpu.model}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="text-sm text-gray-400">Cores</div>
                      <div className="font-mono text-sm">{systemInfo.cpu.cores}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm text-gray-400">Clock</div>
                      <div className="font-mono text-sm">{systemInfo.cpu.clockSpeed}</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Usage</span>
                      <Badge variant={systemInfo.cpu.usage > 70 ? "destructive" : "secondary"}>
                        {systemInfo.cpu.usage.toFixed(0)}%
                      </Badge>
                    </div>
                    <Progress value={systemInfo.cpu.usage} className="h-2" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Temperature</span>
                    <div className="flex items-center gap-1">
                      <Thermometer className="w-4 h-4 text-orange-400" />
                      <span className="text-sm font-mono">{systemInfo.cpu.temperature}°C</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-green-500/30">
                <CardHeader>
                  <CardTitle className="text-green-400 flex items-center">
                    <Monitor className="w-5 h-5 mr-2" />
                    GPU
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-400">Model</div>
                    <div className="font-mono text-sm">{systemInfo.gpu.model}</div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Usage</span>
                      <Badge variant={systemInfo.gpu.usage > 80 ? "destructive" : "secondary"}>
                        {systemInfo.gpu.usage.toFixed(0)}%
                      </Badge>
                    </div>
                    <Progress value={systemInfo.gpu.usage} className="h-2" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Temperature</span>
                    <div className="flex items-center gap-1">
                      <Thermometer className="w-4 h-4 text-orange-400" />
                      <span className="text-sm font-mono">{systemInfo.gpu.temperature}°C</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-purple-400 flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Memory
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="space-y-1">
                      <div className="text-xs text-gray-400">Total</div>
                      <div className="font-mono text-sm">{systemInfo.ram.total}GB</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-gray-400">Used</div>
                      <div className="font-mono text-sm">{systemInfo.ram.used.toFixed(1)}GB</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-gray-400">Free</div>
                      <div className="font-mono text-sm">{(systemInfo.ram.total - systemInfo.ram.used).toFixed(1)}GB</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Usage</span>
                      <Badge variant={(systemInfo.ram.used / systemInfo.ram.total) > 0.8 ? "destructive" : "secondary"}>
                        {((systemInfo.ram.used / systemInfo.ram.total) * 100).toFixed(0)}%
                      </Badge>
                    </div>
                    <Progress value={(systemInfo.ram.used / systemInfo.ram.total) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-orange-500/30">
                <CardHeader>
                  <CardTitle className="text-orange-400 flex items-center">
                    <HardDrive className="w-5 h-5 mr-2" />
                    Storage
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Internal</span>
                      <span className="text-sm font-mono">
                        {systemInfo.storage.internal.used}GB / {systemInfo.storage.internal.total}GB
                      </span>
                    </div>
                    <Progress 
                      value={(systemInfo.storage.internal.used / systemInfo.storage.internal.total) * 100} 
                      className="h-2" 
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">External</span>
                      <span className="text-sm font-mono">
                        {systemInfo.storage.external.used}GB / {systemInfo.storage.external.total}GB
                      </span>
                    </div>
                    <Progress 
                      value={(systemInfo.storage.external.used / systemInfo.storage.external.total) * 100} 
                      className="h-2" 
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="text-yellow-400 flex items-center">
                    <Battery className="w-5 h-5 mr-2" />
                    Battery
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Level</span>
                    <Badge variant={systemInfo.battery.percentage < 20 ? "destructive" : "secondary"}>
                      {systemInfo.battery.percentage}%
                    </Badge>
                  </div>
                  <Progress value={systemInfo.battery.percentage} className="h-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Temperature</span>
                    <div className="flex items-center gap-1">
                      <Thermometer className="w-4 h-4 text-orange-400" />
                      <span className="text-sm font-mono">{systemInfo.battery.temperature}°C</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Status</span>
                    <Badge variant="outline" className="text-green-400 border-green-400">
                      {systemInfo.battery.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-indigo-500/30">
                <CardHeader>
                  <CardTitle className="text-indigo-400 flex items-center">
                    <Monitor className="w-5 h-5 mr-2" />
                    Device
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <div className="text-sm text-gray-400">Model</div>
                    <div className="font-mono text-sm">{systemInfo.device.model}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-gray-400">OS</div>
                    <div className="font-mono text-sm">{systemInfo.device.os} {systemInfo.device.version}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="games">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-green-400">Game Launcher</h3>
                <Button variant="outline" className="border-green-500/50 text-green-400 hover:bg-green-500/10">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Game
                </Button>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                {games.map((game) => (
                  <Card key={game.id} className="bg-black/20 backdrop-blur-sm border-gray-500/30 hover:border-green-500/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{game.icon}</div>
                          <div>
                            <h4 className="font-medium">{game.name}</h4>
                            <p className="text-sm text-gray-400">Last played: {game.lastPlayed}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {game.isOptimized && (
                            <Badge variant="outline" className="text-green-400 border-green-400">
                              Optimized
                            </Badge>
                          )}
                          <Button
                            size="sm"
                            onClick={() => launchGame(game.id)}
                            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                          >
                            <Play className="w-4 h-4 mr-1" />
                            Launch
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-black/20 backdrop-blur-sm border-orange-500/30">
                <CardHeader>
                  <CardTitle className="text-orange-400">Performance Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">Auto-Boost</label>
                      <div className="text-sm text-gray-400">Automatically optimize when launching games</div>
                    </div>
                    <Switch />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">Temperature Warning</label>
                      <div className="text-sm text-gray-400">Alert when CPU temperature is high</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <label className="text-sm font-medium">CPU Priority</label>
                    <Slider defaultValue={[75]} max={100} step={1} className="w-full" />
                    <div className="text-sm text-gray-400">Higher values may improve performance but increase power consumption</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-blue-400">Display Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">FPS Counter</label>
                      <div className="text-sm text-gray-400">Show real-time FPS overlay</div>
                    </div>
                    <Switch 
                      checked={fpsOverlay}
                      onCheckedChange={setFpsOverlay}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">Dark Theme</label>
                      <div className="text-sm text-gray-400">Use dark theme (always enabled)</div>
                    </div>
                    <Switch defaultChecked disabled />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <label className="text-sm font-medium">Animations</label>
                      <div className="text-sm text-gray-400">Enable UI animations and effects</div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black/20 backdrop-blur-sm border-purple-500/30 col-span-full">
                <CardHeader>
                  <CardTitle className="text-purple-400">About FPS Booster Pro</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-gray-400">Version</div>
                        <div className="font-mono text-sm">v1.0.0 Pro</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Compatibility</div>
                        <div className="font-mono text-sm">Android 8.0+</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Build</div>
                        <div className="font-mono text-sm">2024.08.27</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-gray-400">Developer</div>
                        <div className="font-mono text-sm">MGX Gaming Tech</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">License</div>
                        <div className="font-mono text-sm">Professional</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Support</div>
                        <div className="font-mono text-sm">24/7 Premium</div>
                      </div>
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <p className="text-sm text-gray-400 text-center">
                    © 2024 MGX Gaming Technology. All rights reserved.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}