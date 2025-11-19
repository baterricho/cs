import React, { useState } from 'react';
import { Wifi, Monitor, Server, Printer, HardDrive, Shield, Zap, Camera, Globe } from 'lucide-react';

const NetworkDiagram = () => {
  const [hoveredDevice, setHoveredDevice] = useState(null);

  const deviceInfo = {
    router: {
      name: "Router with Firewall",
      specs: "MikroTik hEX S",
      ip: "Gateway for all VLANs",
      details: "Internet gateway, firewall, NAT, QoS"
    },
    switch: {
      name: "Managed Switch",
      specs: "24-port Gigabit",
      ip: "192.168.30.2",
      details: "VLAN support, port management"
    },
    server: {
      name: "Monitoring Server",
      specs: "Windows/Linux Server",
      ip: "192.168.30.10",
      details: "Café management, file storage, DHCP"
    },
    cashier: {
      name: "Cashier/Admin PC",
      specs: "Windows 10/11",
      ip: "192.168.20.10",
      details: "POS system, billing, monitoring"
    },
    printer: {
      name: "Network Printer",
      specs: "Shared Printer",
      ip: "192.168.20.20",
      details: "Receipts and documents"
    },
    wifi: {
      name: "Wireless AP",
      specs: "Dual-band AC",
      ip: "192.168.30.20",
      details: "Staff WiFi + Guest WiFi (isolated)"
    },
    customer: {
      name: "Customer Rental PCs",
      specs: "8-12 units",
      ip: "192.168.10.10-50 (DHCP)",
      details: "Internet access only, isolated network"
    },
    camera: {
      name: "IP Security Cameras",
      specs: "2-4 units",
      ip: "192.168.30.30-33",
      details: "Security monitoring, recording"
    }
  };

  const DeviceCard = ({ icon: Icon, label, color, device, position }) => (
    <div 
      className={`relative ${position}`}
      onMouseEnter={() => setHoveredDevice(device)}
      onMouseLeave={() => setHoveredDevice(null)}
    >
      <div className={`flex flex-col items-center p-4 bg-white rounded-lg shadow-lg border-2 ${color} hover:shadow-xl transition-all cursor-pointer`}>
        <Icon className="w-8 h-8 mb-2" />
        <span className="text-xs font-semibold text-center">{label}</span>
      </div>
      {hoveredDevice === device && (
        <div className="absolute z-50 bg-gray-900 text-white p-3 rounded-lg shadow-xl w-64 text-xs left-1/2 transform -translate-x-1/2 mt-2">
          <div className="font-bold mb-1">{deviceInfo[device].name}</div>
          <div className="text-gray-300 mb-1">{deviceInfo[device].specs}</div>
          <div className="text-blue-300 mb-1">{deviceInfo[device].ip}</div>
          <div className="text-gray-400">{deviceInfo[device].details}</div>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 p-8 overflow-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Computer Shop Network Architecture</h1>
          <p className="text-gray-600">Tiniguiban Highway, Puerto Princesa City</p>
          <p className="text-sm text-gray-500 mt-2">Hover over devices for detailed information</p>
        </div>

        {/* Network Diagram */}
        <div className="relative bg-white rounded-xl shadow-2xl p-8 mb-8">
          
          {/* Internet Cloud */}
          <div className="flex justify-center mb-8">
            <div className="flex flex-col items-center">
              <Globe className="w-16 h-16 text-blue-500 mb-2" />
              <span className="font-bold text-lg">INTERNET</span>
              <span className="text-xs text-gray-500">50-100 Mbps Fiber</span>
            </div>
          </div>

          {/* Vertical line from Internet */}
          <div className="flex justify-center">
            <div className="w-1 h-12 bg-gray-400"></div>
          </div>

          {/* Router Level */}
          <div className="flex justify-center mb-8">
            <DeviceCard 
              icon={Shield} 
              label="Router + Firewall" 
              color="border-red-500"
              device="router"
              position=""
            />
          </div>

          {/* Vertical line from Router */}
          <div className="flex justify-center">
            <div className="w-1 h-12 bg-gray-400"></div>
          </div>

          {/* Switch Level */}
          <div className="flex justify-center mb-8">
            <DeviceCard 
              icon={HardDrive} 
              label="Managed Switch" 
              color="border-purple-500"
              device="switch"
              position=""
            />
          </div>

          {/* Main Distribution Lines */}
          <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-4xl h-12">
              <div className="absolute top-0 left-1/2 w-1 h-6 bg-gray-400"></div>
              <div className="absolute top-6 left-0 right-0 h-1 bg-gray-400"></div>
              <div className="absolute top-6 left-0 w-1 h-6 bg-gray-400"></div>
              <div className="absolute top-6 left-1/3 w-1 h-6 bg-gray-400"></div>
              <div className="absolute top-6 left-2/3 w-1 h-6 bg-gray-400"></div>
              <div className="absolute top-6 right-0 w-1 h-6 bg-gray-400"></div>
            </div>
          </div>

          {/* VLAN Sections */}
          <div className="grid grid-cols-3 gap-8 mb-8">
            
            {/* VLAN 10 - Customer Network */}
            <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-300">
              <div className="text-center mb-4">
                <h3 className="font-bold text-blue-800">VLAN 10</h3>
                <p className="text-xs text-blue-600">Customer Network</p>
                <p className="text-xs text-gray-600">192.168.10.0/24</p>
              </div>
              <div className="space-y-4">
                <DeviceCard 
                  icon={Monitor} 
                  label="Rental PC 1-4" 
                  color="border-blue-400"
                  device="customer"
                  position=""
                />
                <DeviceCard 
                  icon={Monitor} 
                  label="Rental PC 5-8" 
                  color="border-blue-400"
                  device="customer"
                  position=""
                />
                <DeviceCard 
                  icon={Monitor} 
                  label="Rental PC 9-12" 
                  color="border-blue-400"
                  device="customer"
                  position=""
                />
                <div className="text-center mt-4 p-2 bg-blue-100 rounded">
                  <p className="text-xs font-semibold text-blue-800">🔒 Internet Only</p>
                  <p className="text-xs text-blue-600">No access to other VLANs</p>
                </div>
              </div>
            </div>

            {/* VLAN 20 - Business Network */}
            <div className="bg-green-50 rounded-lg p-6 border-2 border-green-300">
              <div className="text-center mb-4">
                <h3 className="font-bold text-green-800">VLAN 20</h3>
                <p className="text-xs text-green-600">Business Operations</p>
                <p className="text-xs text-gray-600">192.168.20.0/24</p>
              </div>
              <div className="space-y-4">
                <DeviceCard 
                  icon={Monitor} 
                  label="Cashier/Admin PC" 
                  color="border-green-400"
                  device="cashier"
                  position=""
                />
                <DeviceCard 
                  icon={Printer} 
                  label="Network Printer" 
                  color="border-green-400"
                  device="printer"
                  position=""
                />
                <div className="text-center mt-4 p-2 bg-green-100 rounded">
                  <p className="text-xs font-semibold text-green-800">💼 POS System</p>
                  <p className="text-xs text-green-600">Billing & Management</p>
                </div>
              </div>
            </div>

            {/* VLAN 30 - Management Network */}
            <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-300">
              <div className="text-center mb-4">
                <h3 className="font-bold text-purple-800">VLAN 30</h3>
                <p className="text-xs text-purple-600">Management Network</p>
                <p className="text-xs text-gray-600">192.168.30.0/24</p>
              </div>
              <div className="space-y-4">
                <DeviceCard 
                  icon={Server} 
                  label="Monitoring Server" 
                  color="border-purple-400"
                  device="server"
                  position=""
                />
                <DeviceCard 
                  icon={Wifi} 
                  label="Wireless AP" 
                  color="border-purple-400"
                  device="wifi"
                  position=""
                />
                <DeviceCard 
                  icon={Camera} 
                  label="IP Cameras (2-4)" 
                  color="border-purple-400"
                  device="camera"
                  position=""
                />
                <div className="text-center mt-4 p-2 bg-purple-100 rounded">
                  <p className="text-xs font-semibold text-purple-800">🛡️ Full Access</p>
                  <p className="text-xs text-purple-600">Admin & Monitoring</p>
                </div>
              </div>
            </div>
          </div>

          {/* UPS Power Protection */}
          <div className="flex justify-center mt-8 pt-8 border-t-2 border-dashed border-gray-300">
            <div className="bg-yellow-50 rounded-lg p-4 border-2 border-yellow-400 flex items-center space-x-4">
              <Zap className="w-10 h-10 text-yellow-600" />
              <div>
                <p className="font-bold text-yellow-800">UPS Power Protection</p>
                <p className="text-xs text-yellow-600">1000VA - Router, Switch, Server</p>
              </div>
            </div>
          </div>
        </div>

        {/* Legend and Key Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Network Legend */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Network Legend</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-blue-300 rounded"></div>
                <span className="text-sm">VLAN 10 - Customer/Rental Network (Isolated)</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-300 rounded"></div>
                <span className="text-sm">VLAN 20 - Business Operations Network</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-purple-300 rounded"></div>
                <span className="text-sm">VLAN 30 - Management Network</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-1 bg-gray-400 rounded"></div>
                <span className="text-sm">Network Connection</span>
              </div>
            </div>
          </div>

          {/* Security Features */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Security Features</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <span className="text-green-600">✓</span>
                <span>Firewall protection at router level</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-600">✓</span>
                <span>VLAN segmentation isolates customer network</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-600">✓</span>
                <span>Bandwidth control (5-8 Mbps per customer PC)</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-600">✓</span>
                <span>Guest WiFi with client isolation</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-600">✓</span>
                <span>Content filtering and malware protection</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-600">✓</span>
                <span>IP camera surveillance with recording</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-800">Technical Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Network Performance</h4>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Internet: 50-100 Mbps</li>
                <li>• LAN Speed: 1 Gbps</li>
                <li>• Customer PC: 5-8 Mbps each</li>
                <li>• WiFi: 802.11ac Dual-band</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Device Count</h4>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Customer PCs: 8-12 units</li>
                <li>• Admin Workstation: 1</li>
                <li>• Network Printer: 1</li>
                <li>• Server: 1</li>
                <li>• IP Cameras: 2-4</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Management Software</h4>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• HandyCafe / CafeTimePro</li>
                <li>• Time tracking & billing</li>
                <li>• Remote monitoring</li>
                <li>• Automated shutdown</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Network Infrastructure Plan v1.0 | Tiniguiban Highway, Puerto Princesa City</p>
          <p className="mt-1">Total Investment: ₱69,850 (Full Implementation) | ₱35,000-₱40,000 (Budget Option)</p>
        </div>

      </div>
    </div>
  );
};

export default NetworkDiagram;