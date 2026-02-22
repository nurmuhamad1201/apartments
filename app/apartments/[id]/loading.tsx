 
export default function ApartmentLoading() {
  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="h-6 bg-gray-200 rounded w-24 mb-6 animate-pulse"></div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
          <div className="w-full h-96 bg-gray-200"></div>
          
          <div className="p-8 space-y-6">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded space-y-2">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-6 bg-gray-200 rounded w-24"></div>
              </div>
              <div className="bg-gray-50 p-4 rounded space-y-2">
                <div className="h-4 bg-gray-200 rounded w-16"></div>
                <div className="h-6 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="h-6 bg-gray-200 rounded w-32"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}