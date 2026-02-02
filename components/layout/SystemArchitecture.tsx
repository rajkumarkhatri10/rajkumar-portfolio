import { Monitor, Server, Database, ArrowRight } from 'lucide-react';

export default function SystemArchitecture() {
    return (
            <div className="flex items-center justify-center gap-8 opacity-80">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 mx-auto rounded-lg bg-gradient-to-br from-[#007AFF]/20 to-[#007AFF]/5 border border-[#007AFF]/30 flex items-center justify-center">
          <Monitor className="w-8 h-8 text-[#007AFF]" />
        </div>
        <p className="text-xs font-mono text-gray-500">Frontend</p>
      </div>

      <ArrowRight className="w-6 h-6 text-gray-600" />

      <div className="text-center space-y-2">
        <div className="w-16 h-16 mx-auto rounded-lg bg-gradient-to-br from-[#007AFF]/20 to-[#007AFF]/5 border border-[#007AFF]/30 flex items-center justify-center">
          <Server className="w-8 h-8 text-[#007AFF]" />
        </div>
        <p className="text-xs font-mono text-gray-500">API</p>
      </div>

      <ArrowRight className="w-6 h-6 text-gray-600" />

      <div className="text-center space-y-2">
        <div className="w-16 h-16 mx-auto rounded-lg bg-gradient-to-br from-[#007AFF]/20 to-[#007AFF]/5 border border-[#007AFF]/30 flex items-center justify-center">
          <Database className="w-8 h-8 text-[#007AFF]" />
        </div>
        <p className="text-xs font-mono text-gray-500">Database</p>
      </div>
    </div>
    );
}