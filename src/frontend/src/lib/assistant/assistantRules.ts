export function getAssistantResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();

  // Dashboard help
  if (message.includes('dashboard') || message.includes('overview')) {
    return "The Dashboard tab shows you an overview of your productivity:\n\n• Total number of notes and trackers\n• Recent notes preview\n• List of active trackers\n\nIt's your central hub to see everything at a glance!";
  }

  // Notes help
  if (message.includes('note') && (message.includes('create') || message.includes('add') || message.includes('new'))) {
    return "To create a new note:\n\n1. Go to the Notes tab\n2. Click the 'New Note' button\n3. Enter a title (required)\n4. Write your note content\n5. Click 'Create Note'\n\nYour note will be saved automatically!";
  }

  if (message.includes('note') && (message.includes('edit') || message.includes('update') || message.includes('change'))) {
    return "To edit a note:\n\n1. Go to the Notes tab\n2. Find the note you want to edit\n3. Click the 'Edit' button on the note card\n4. Make your changes\n5. Click 'Update Note'\n\nNote: You cannot change the title when editing.";
  }

  if (message.includes('note') && (message.includes('delete') || message.includes('remove'))) {
    return "To delete a note:\n\n1. Go to the Notes tab\n2. Find the note you want to delete\n3. Click the trash icon button\n4. Confirm the deletion\n\nWarning: This action cannot be undone!";
  }

  if (message.includes('note')) {
    return "The Notes tab lets you create, edit, and delete notes:\n\n• Click 'New Note' to create a note\n• Each note has a title and content\n• Use the Edit button to modify a note\n• Use the trash icon to delete a note\n\nAll your notes are stored securely!";
  }

  // Tracker help
  if (message.includes('tracker') && (message.includes('create') || message.includes('add') || message.includes('new'))) {
    return "To create a tracker:\n\n1. Go to the Tracker tab\n2. Click 'New Tracker'\n3. Enter a name (e.g., 'Exercise', 'Reading')\n4. Optionally add a description\n5. Click 'Create Tracker'\n\nYou can then check in daily to track your habit!";
  }

  if (message.includes('tracker') && (message.includes('check') || message.includes('mark') || message.includes('today'))) {
    return "To check in for today:\n\n1. Go to the Tracker tab\n2. Find your tracker\n3. Toggle the 'Check in for today' switch\n\nYou can see your last 7 days of history below each tracker!";
  }

  if (message.includes('tracker') && message.includes('history')) {
    return "Each tracker shows your last 7 days of history:\n\n• Green with checkmark = Checked in\n• Gray with circle = Not checked in\n• Light circle = No data yet\n• Ring around today's box\n\nThis helps you visualize your consistency!";
  }

  if (message.includes('tracker')) {
    return "The Tracker tab helps you build habits:\n\n• Create trackers for habits you want to build\n• Check in daily by toggling the switch\n• View your 7-day history for each tracker\n• Track multiple habits at once\n\nConsistency is key to building habits!";
  }

  // Games help
  if (message.includes('game') || message.includes('tic') || message.includes('tac') || message.includes('toe')) {
    return "The Games tab features Tic-Tac-Toe:\n\n• Two players take turns (X and O)\n• Click any empty square to place your mark\n• Get three in a row to win (horizontal, vertical, or diagonal)\n• Click 'Play Again' to reset the game\n\nTake a break and have some fun!";
  }

  // Assistant help
  if (message.includes('assistant') || message.includes('help') || message.includes('how')) {
    return "I'm here to help you use this app! I can answer questions about:\n\n• Dashboard - Overview of your data\n• Notes - Creating, editing, and deleting notes\n• Tracker - Building and tracking habits\n• Games - Playing Tic-Tac-Toe\n• Navigation - Finding your way around\n\nJust ask me anything!";
  }

  // Login/Authentication
  if (message.includes('login') || message.includes('account') || message.includes('anonymous')) {
    return "About authentication:\n\n• You can use the app without logging in (anonymous mode)\n• Anonymous data is stored locally on your device\n• Login with Internet Identity to sync across devices\n• Click the Login button in the top right to authenticate\n• Your data is separated by user for privacy\n\nLogging in ensures your data is backed up!";
  }

  // Navigation
  if (message.includes('tab') || message.includes('navigate') || message.includes('where')) {
    return "The app has 5 main tabs:\n\n1. Dashboard - Overview of your notes and trackers\n2. Notes - Create and manage notes\n3. Tracker - Track daily habits\n4. Games - Play Tic-Tac-Toe\n5. Assistant - That's me! Ask questions here\n\nClick any tab at the top to switch between them!";
  }

  // Default response
  return "I'm your productivity assistant! I can help you with:\n\n• Understanding the Dashboard\n• Creating and managing Notes\n• Using the Tracker feature\n• Playing Games\n• Navigating the app\n• Login and authentication\n\nWhat would you like to know more about?";
}
