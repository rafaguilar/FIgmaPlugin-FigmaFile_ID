// Configuration Helper for Google Sheets Component Generator Plugin

// =============================================================================
// GOOGLE SHEETS CONFIGURATION
// =============================================================================

// Your Google Sheets API Key (get from Google Cloud Console)
const GOOGLE_SHEETS_API_KEY = 'AIzaSyC55La9khFWuMKnBA-9ORaaDH9NYyWfncc';

// Your Spreadsheet ID (from the URL: docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit)
const SPREADSHEET_ID = '1HneZCjZcNQ2I6I3HkWRda7FE_a0Z9RTHtoNAZjPfFws';

// Sheet range to read (adjust if your data is in different columns)
const SHEET_RANGE = 'Sheet1!A:N';

// =============================================================================
// FIGMA COMPONENT CONFIGURATION
// =============================================================================

// Option A: Published Library Component Keys (Recommended)
// To get component keys: Right-click component → Copy/Paste → Copy link
const COMPONENT_LIBRARY_KEYS = {
  'Email': 'COMPONENT_KEY_FOR_EMAIL',
  'Push': 'COMPONENT_KEY_FOR_PUSH',
  'Ring (En Route, On Trip)': 'COMPONENT_KEY_FOR_RING',
  'Ring (Message Hub)': 'COMPONENT_KEY_FOR_RING_MESSAGE_HUB',
  'Uber Interstitial': 'COMPONENT_KEY_FOR_UBER_INTERSTITIAL',
  'Landing page': 'COMPONENT_KEY_FOR_LANDING_PAGE',
  'Meta (TBC)': 'COMPONENT_KEY_FOR_META',
  'YouTube (TBC)': 'COMPONENT_KEY_FOR_YOUTUBE',
  'Comments': 'COMPONENT_KEY_FOR_COMMENTS'
};

// Option B: Source File IDs (if not using published components)
// To get file IDs: Open file and copy ID from URL
const SOURCE_FILE_IDS = {
  'Email': 'otYMBMmNoqz3Bz9QnbgkUt',
  'Push': 'AAUTRrOz6zmORIneIzOUMo',
  'Ring (En Route, On Trip)': 'aqWgGhopTTWd53ZTQu7P1b',
  'Ring (Message Hub)': '5XJWiCX6OyLg85lGY7sfZU',
  'Uber Interstitial': 'RJ230WVMQytZmjzP6TCdC0',
  'Landing page': 'reWpCjnpjcX1BGSE9xb4Sl',
  'Meta (TBC)': '',
  'YouTube (TBC)': '',
  'Comments': ''
};

// =============================================================================
// PLUGIN SETTINGS
// =============================================================================

const PLUGIN_SETTINGS = {
  // How to space components vertically in generated files (pixels)
  COMPONENT_SPACING: 200,
  
  // Maximum length for each part of the file name
  MAX_FILENAME_PART_LENGTH: 50,
  
  // Character to use for joining file name parts
  FILENAME_SEPARATOR: ' - ',
  
  // Whether to create separate pages for each component type
  CREATE_SEPARATE_PAGES: true,
  
  // Whether to add creation timestamp to file names
  ADD_TIMESTAMP: false
};

// =============================================================================
// SETUP INSTRUCTIONS
// =============================================================================

/*

QUICK SETUP STEPS:

1. GOOGLE SHEETS API:
   - Go to https://console.cloud.google.com/
   - Create/select project
   - Enable Google Sheets API
   - Create API key
   - Update GOOGLE_SHEETS_API_KEY above

2. SPREADSHEET SETUP:
   - Make your sheet publicly readable
   - Copy spreadsheet ID from URL
   - Update SPREADSHEET_ID above

3. FIGMA COMPONENTS:
   Option A - Published Components (Recommended):
   - Publish your components to a library
   - Get component keys (right-click → copy link)
   - Update COMPONENT_LIBRARY_KEYS above
   
   Option B - Direct File Access:
   - Note the file ID for each component's source file
   - Update SOURCE_FILE_IDS above

4. INSTALL PLUGIN:
   - Copy these values to code.js CONFIG object
   - Install plugin in Figma Desktop App
   - Test with small dataset first

*/

// =============================================================================
// VALIDATION HELPER
// =============================================================================

function validateConfiguration() {
  const errors = [];
  
  if (!GOOGLE_SHEETS_API_KEY || GOOGLE_SHEETS_API_KEY === 'AIzaSyC55La9khFWuMKnBA-9ORaaDH9NYyWfncc') {
    errors.push('Google Sheets API key not configured');
  }
  
  if (!SPREADSHEET_ID || SPREADSHEET_ID === '1HneZCjZcNQ2I6I3HkWRda7FE_a0Z9RTHtoNAZjPfFws') {
    errors.push('Spreadsheet ID not configured');
  }
  
  // Check if at least one component source is configured
  const hasFileIds = Object.values(SOURCE_FILE_IDS).some(id => 
    id && !id.includes('FIGMA_FILE_ID')
  );
  
  const hasComponentKeys = Object.values(COMPONENT_LIBRARY_KEYS).some(key => 
    key && !key.includes('COMPONENT_KEY')
  );
  
  if (!hasFileIds && !hasComponentKeys) {
    errors.push('No component sources configured');
  }
  
  if (errors.length > 0) {
    console.error('Configuration Errors:', errors);
    return false;
  }
  
  console.log('Configuration validation passed!');
  return true;
}

// Export configuration
const PLUGIN_CONFIG = {
  GOOGLE_SHEETS_API_KEY,
  SPREADSHEET_ID,
  RANGE: SHEET_RANGE,
  SOURCE_FILE_IDS,
  COMPONENT_LIBRARY_KEYS,
  PLUGIN_SETTINGS
};

// Run validation
validateConfiguration();
