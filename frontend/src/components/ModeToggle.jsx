const ModeToggle = ({ mode, onModeChange }) => {
  return (
    <div className="flex items-center justify-center mb-6 space-x-4">
      <button
        onClick={() => onModeChange('theatre')}
        className={`px-4 py-2 rounded-md font-semibold transition-colors ${
          mode === 'theatre'
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        🎭 Theatre
      </button>
      <button
        onClick={() => onModeChange('home')}
        className={`px-4 py-2 rounded-md font-semibold transition-colors ${
          mode === 'home'
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        🏠 Home (OTT)
      </button>
    </div>
  )
}

export default ModeToggle