import { Terminal, AlertTriangle, ExternalLink } from 'lucide-react';

export default function SetupRequired() {
  return (
    <div className="min-h-screen bg-[#F4F4F5] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center font-mono text-gray-900 mb-2">
            CONFIGURATION_REQUIRED
          </h2>
          <p className="text-center text-gray-500 mb-8 font-mono text-sm max-w-md mx-auto">
            The Engineer Progress OS requires Firebase configuration to function.
            Please configure your environment variables.
          </p>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 font-mono text-sm space-y-4">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">1. Create a Firebase Project</h3>
              <p className="text-gray-600 mb-2">
                Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">Firebase Console <ExternalLink className="w-3 h-3" /></a> and create a new project.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-2">2. Enable Authentication & Firestore</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
                <li>Enable <strong>Email/Password</strong> in Authentication</li>
                <li>Create a <strong>Firestore Database</strong></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-2">3. Add Environment Variables</h3>
              <p className="text-gray-600 mb-2">
                Create a <code className="bg-gray-200 px-1 py-0.5 rounded">.env</code> file in the root directory with your keys:
              </p>
              <pre className="bg-black text-white p-4 rounded-lg overflow-x-auto text-xs">
{`VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id`}
              </pre>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={() => window.location.reload()}
              className="bg-black text-white px-6 py-3 rounded-lg font-mono text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors inline-flex items-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              Reload Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
