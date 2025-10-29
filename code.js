// Enhanced Figma Plugin for Google Sheets Component Generation
// Compatible with Figma's JavaScript environment

figma.showUI(__html__, { width: 400, height: 600 });

// =============================================================================
// CONFIGURATION - Update these values with your actual component keys/file IDs
// =============================================================================

const CONFIG = {
  GOOGLE_SHEETS_API_KEY: 'AIzaSyC55La9khFWuMKnBA-9ORaaDH9NYyWfncc', // Set this from your config
  SPREADSHEET_ID: '1HneZCjZcNQ2I6I3HkWRda7FE_a0Z9RTHtoNAZjPfFws', // Set this from your config 
  RANGE: 'Sheet1!A:N',
  
  // Option 1: Published Library Component Keys (Recommended)
  COMPONENT_LIBRARY_KEYS: {
    'Push': '',
    'Ring (En Route, On Trip)': '',
    'Ring (Message Hub)': '',
    'Uber Interstitial': '',
    'Landing page': '',
    'Meta (TBC)': '',
    'YouTube (TBC)': '',
    'Comments': ''
  },
  
  // Option 2: Source File IDs (if not using published components)
  SOURCE_FILE_IDS: {
    'Email': 'otYMBMmNoqz3Bz9QnbgkUt',
    'Push': 'AAUTRrOz6zmORIneIzOUMo',
    'Ring (En Route, On Trip)': 'aqWgGhopTTWd53ZTQu7P1b',
    'Ring (Message Hub)': '5XJWiCX6OyLg85lGY7sfZU',
    'Uber Interstitial': 'RJ230WVMQytZmjzP6TCdC0',
    'Landing page': 'reWpCjnpjcX1BGSE9xb4Sl',
    'Meta (TBC)': '',
    'YouTube (TBC)': '',
    'Comments': ''
  },
  
  // Plugin Settings
  COMPONENT_SPACING: 200,
  MAX_FILENAME_PART_LENGTH: 50,
  FILENAME_SEPARATOR: ' - ',
  CREATE_SEPARATE_PAGES: true,
  ADD_TIMESTAMP: false
};

// Column mapping (0-indexed)
const COLUMNS = {
  ACCOUNT: 0,
  TRIGGER: 1,
  KEY_MESSAGE: 2,
  DATES: 3,
  EMAIL: 4,
  PUSH: 5,
  RING_EN_ROUTE: 6,
  RING_MESSAGE_HUB: 7,
  UBER_INTERSTITIAL: 8,
  LANDING_PAGE: 9,
  META_TBC: 10,
  YOUTUBE_TBC: 11,
  COMMENTS: 12
};

// Component name mapping
const COMPONENT_NAMES = {
  [COLUMNS.EMAIL]: 'Email',
  [COLUMNS.PUSH]: 'Push',
  [COLUMNS.RING_EN_ROUTE]: 'Ring (En Route, On Trip)',
  [COLUMNS.RING_MESSAGE_HUB]: 'Ring (Message Hub)',
  [COLUMNS.UBER_INTERSTITIAL]: 'Uber Interstitial',
  [COLUMNS.LANDING_PAGE]: 'Landing page',
  [COLUMNS.META_TBC]: 'Meta (TBC)',
  [COLUMNS.YOUTUBE_TBC]: 'YouTube (TBC)',
  [COLUMNS.COMMENTS]: 'Comments'
};

// =============================================================================
// MAIN PLUGIN LOGIC
// =============================================================================

figma.ui.onmessage = async function(msg) {
  try {
    if (msg.type === 'start-generation') {
      await generateFilesFromSheet(msg.apiKey, msg.spreadsheetId);
    }
    
    if (msg.type === 'test-connection') {
      await testGoogleSheetsConnection(msg.apiKey, msg.spreadsheetId);
    }
    
    if (msg.type === 'cancel') {
      figma.closePlugin();
    }
  } catch (error) {
    figma.ui.postMessage({
      type: 'error',
      message: 'Plugin error: ' + error.message
    });
  }
};

async function generateFilesFromSheet(apiKey, spreadsheetId) {
  try {
    // Update config with user inputs
    CONFIG.GOOGLE_SHEETS_API_KEY = apiKey;
    CONFIG.SPREADSHEET_ID = spreadsheetId;
    
    // Step 1: Validate configuration
    figma.ui.postMessage({ type: 'status', message: 'Validating configuration...' });
    validateConfiguration();
    
    // Step 2: Fetch data from Google Sheets
    figma.ui.postMessage({ type: 'status', message: 'Fetching data from Google Sheets...' });
    const sheetData = await fetchSheetData(apiKey, spreadsheetId);
    
    if (!sheetData || sheetData.length === 0) {
      throw new Error('No data found in the specified sheet range');
    }
    
    // Step 3: Process each row (skip header row)
    const dataRows = sheetData.slice(1).filter(function(row) { return row && row.length > 0; });
    
    if (dataRows.length === 0) {
      throw new Error('No data rows found to process');
    }
    
    figma.ui.postMessage({ 
      type: 'status', 
      message: 'Found ' + dataRows.length + ' rows to process. Starting generation...'
    });
    
    let successCount = 0;
    let errorCount = 0;
    
    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      
      try {
        figma.ui.postMessage({ 
          type: 'status', 
          message: 'Processing row ' + (i + 1) + ' of ' + dataRows.length + ': ' + generateFileName(row)
        });
        
        await processRow(row, i + 1);
        successCount++;
        
      } catch (error) {
        console.error('Error processing row ' + (i + 1) + ':', error);
        errorCount++;
        
        figma.ui.postMessage({ 
          type: 'warning', 
          message: 'Row ' + (i + 1) + ' failed: ' + error.message
        });
      }
    }
    
    // Final summary
    const summary = 'Generation complete! ✅ ' + successCount + ' files created successfully, ❌ ' + errorCount + ' failed';
    figma.ui.postMessage({
      type: 'success',
      message: summary
    });
    
  } catch (error) {
    throw new Error('Failed to generate files: ' + error.message);
  }
}

async function testGoogleSheetsConnection(apiKey, spreadsheetId) {
  try {
    figma.ui.postMessage({ type: 'status', message: 'Testing Google Sheets connection...' });
    
    const sheetData = await fetchSheetData(apiKey, spreadsheetId);
    
    if (sheetData && sheetData.length > 0) {
      figma.ui.postMessage({
        type: 'success',
        message: '✅ Connection successful! Found ' + sheetData.length + ' rows'
      });
    } else {
      throw new Error('No data found in sheet');
    }
  } catch (error) {
    throw new Error('Connection test failed: ' + error.message);
  }
}

function validateConfiguration() {
  const errors = [];
  
  // Check for required component sources
  const hasLibraryKeys = Object.values(CONFIG.COMPONENT_LIBRARY_KEYS).some(function(key) { 
    return key && key.trim() !== ''; 
  });
  const hasFileIds = Object.values(CONFIG.SOURCE_FILE_IDS).some(function(id) { 
    return id && id.trim() !== ''; 
  });
  
  if (!hasLibraryKeys && !hasFileIds) {
    errors.push('No component sources configured. Please set either COMPONENT_LIBRARY_KEYS or SOURCE_FILE_IDS in the CONFIG object.');
  }
  
  if (errors.length > 0) {
    throw new Error('Configuration validation failed:\n' + errors.join('\n'));
  }
}

// =============================================================================
// GOOGLE SHEETS API
// =============================================================================

async function fetchSheetData(apiKey, spreadsheetId) {
  const url = 'https://sheets.googleapis.com/v4/spreadsheets/' + spreadsheetId + '/values/' + CONFIG.RANGE + '?key=' + apiKey;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    const errorData = await response.text();
    throw new Error('Google Sheets API error (' + response.status + '): ' + errorData);
  }
  
  const data = await response.json();
  return data.values || [];
}

// =============================================================================
// ROW PROCESSING
// =============================================================================

async function processRow(row, rowNumber) {
  // Step 1: Generate file name from columns B, C, D, E
  const fileName = generateFileName(row);
  
  if (!fileName || fileName.trim() === '') {
    throw new Error('Could not generate valid file name from row data');
  }
  
  // Step 2: Identify which components to include
  const componentsToInclude = identifyComponents(row);
  
  if (componentsToInclude.length === 0) {
    console.log('Row ' + rowNumber + ': No components marked with "x", skipping');
    return;
  }
  
  console.log('Row ' + rowNumber + ': Creating file "' + fileName + '" with components: ' + componentsToInclude.join(', '));
  
  // Step 3: Create new pages in current file
  const mainPage = await createPageForRow(fileName, componentsToInclude);
  
  // Step 4: Copy components to the page
  await copyComponentsToPage(mainPage, componentsToInclude, rowNumber);
}

function generateFileName(row) {
  const trigger = (row[COLUMNS.TRIGGER] || '').toString().trim();
  const keyMessage = (row[COLUMNS.KEY_MESSAGE] || '').toString().trim();
  const dates = (row[COLUMNS.DATES] || '').toString().trim();
  const email = (row[COLUMNS.EMAIL] || '').toString().trim();
  
  // Clean and filter parts
  const parts = [trigger, keyMessage, dates, email]
    .filter(function(part) { return part && part !== '' && part.toLowerCase() !== 'x'; })
    .map(function(part) { return part.substring(0, CONFIG.MAX_FILENAME_PART_LENGTH); })
    .map(function(part) { return part.replace(/[^\w\s-]/g, '').trim(); });
  
  if (parts.length === 0) {
    return 'Generated File ' + Date.now();
  }
  
  let fileName = parts.join(CONFIG.FILENAME_SEPARATOR);
  
  if (CONFIG.ADD_TIMESTAMP) {
    const timestamp = new Date().toISOString().slice(0, 10);
    fileName += ' (' + timestamp + ')';
  }
  
  return fileName;
}

function identifyComponents(row) {
  const components = [];
  
  Object.entries(COMPONENT_NAMES).forEach(function(entry) {
    const columnIndex = entry[0];
    const componentName = entry[1];
    const cellValue = row[parseInt(columnIndex)];
    if (cellValue && cellValue.toString().toLowerCase().trim() === 'x') {
      components.push(componentName);
    }
  });
  
  return components;
}

// =============================================================================
// FIGMA FILE CREATION
// =============================================================================

async function createPageForRow(fileName, componentsToInclude) {
  // Create a new page for this row
  const page = figma.createPage();
  page.name = fileName;
  
  // Set the new page as current
  figma.currentPage = page;
  
  if (CONFIG.CREATE_SEPARATE_PAGES) {
    // Create separate frames for each component type
    let yOffset = 0;
    
    for (let i = 0; i < componentsToInclude.length; i++) {
      const componentName = componentsToInclude[i];
      const frame = figma.createFrame();
      frame.name = componentName + ' Section';
      frame.x = 0;
      frame.y = yOffset;
      frame.resize(800, 400);
      frame.fills = [{ type: 'SOLID', color: { r: 0.98, g: 0.98, b: 0.98 } }];
      
      // Add section title
      await addTextToFrame(frame, componentName, 20, 20);
      
      page.appendChild(frame);
      yOffset += 450;
    }
  }
  
  return page;
}

async function copyComponentsToPage(targetPage, componentNames, rowNumber) {
  figma.ui.postMessage({ 
    type: 'status', 
    message: 'Copying ' + componentNames.length + ' components to "' + targetPage.name + '"...'
  });
  
  let yOffset = CONFIG.CREATE_SEPARATE_PAGES ? 60 : 0;
  
  for (let i = 0; i < componentNames.length; i++) {
    const componentName = componentNames[i];
    try {
      const success = await copyComponent(targetPage, componentName, 50, yOffset);
      
      if (success) {
        console.log('✅ Successfully copied component: ' + componentName);
      } else {
        console.warn('⚠️ Created placeholder for: ' + componentName);
      }
      
      yOffset += CONFIG.COMPONENT_SPACING;
      
    } catch (error) {
      console.error('❌ Failed to copy component ' + componentName + ':', error);
      
      // Create error placeholder
      await createErrorPlaceholder(targetPage, componentName, 50, yOffset, error.message);
      yOffset += CONFIG.COMPONENT_SPACING;
    }
  }
}

// =============================================================================
// COMPONENT COPYING LOGIC
// =============================================================================

async function copyComponent(targetPage, componentName, x, y) {
  // Try published library component first
  const libraryKey = CONFIG.COMPONENT_LIBRARY_KEYS[componentName];
  if (libraryKey && libraryKey.trim() !== '') {
    try {
      return await copyLibraryComponent(targetPage, componentName, libraryKey, x, y);
    } catch (error) {
      console.warn('Failed to copy from library: ' + error.message);
    }
  }
  
  // Try direct file access as fallback
  const sourceFileId = CONFIG.SOURCE_FILE_IDS[componentName];
  if (sourceFileId && sourceFileId.trim() !== '') {
    try {
      return await copyFromSourceFile(targetPage, componentName, sourceFileId, x, y);
    } catch (error) {
      console.warn('Failed to copy from source file: ' + error.message);
    }
  }
  
  // Create placeholder if all methods fail
  await createPlaceholder(targetPage, componentName, x, y);
  return false;
}

async function copyLibraryComponent(targetPage, componentName, componentKey, x, y) {
  try {
    // Import component from library
    const component = await figma.importComponentByKeyAsync(componentKey);
    
    // Create instance
    const instance = component.createInstance();
    instance.x = x;
    instance.y = y;
    instance.name = componentName + ' Instance';
    
    targetPage.appendChild(instance);
    return true;
    
  } catch (error) {
    throw new Error('Library import failed: ' + error.message);
  }
}

async function copyFromSourceFile(targetPage, componentName, sourceFileId, x, y) {
  // Note: Direct file access from plugins is limited
  throw new Error('Direct file access not implemented - use published library components');
}

async function createPlaceholder(targetPage, componentName, x, y) {
  // Create placeholder frame
  const frame = figma.createFrame();
  frame.name = componentName;
  frame.x = x;
  frame.y = y;
  frame.resize(300, 150);
  frame.fills = [{ 
    type: 'SOLID', 
    color: { r: 0.9, g: 0.9, b: 0.9 } 
  }];
  frame.strokes = [{ 
    type: 'SOLID', 
    color: { r: 0.7, g: 0.7, b: 0.7 } 
  }];
  frame.strokeWeight = 2;
  frame.dashPattern = [5, 5];
  
  // Add component name text
  await addTextToFrame(frame, componentName, 10, 10);
  await addTextToFrame(frame, '(Placeholder - Component not found)', 10, 40, 12, { r: 0.6, g: 0.6, b: 0.6 });
  
  targetPage.appendChild(frame);
}

async function createErrorPlaceholder(targetPage, componentName, x, y, errorMessage) {
  const frame = figma.createFrame();
  frame.name = componentName + ' (Error)';
  frame.x = x;
  frame.y = y;
  frame.resize(300, 150);
  frame.fills = [{ 
    type: 'SOLID', 
    color: { r: 1, g: 0.9, b: 0.9 } 
  }];
  frame.strokes = [{ 
    type: 'SOLID', 
    color: { r: 0.8, g: 0.2, b: 0.2 } 
  }];
  frame.strokeWeight = 2;
  
  await addTextToFrame(frame, componentName, 10, 10);
  await addTextToFrame(frame, '❌ Error: ' + errorMessage, 10, 40, 10, { r: 0.8, g: 0.2, b: 0.2 });
  
  targetPage.appendChild(frame);
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

async function addTextToFrame(frame, text, x, y, fontSize, color) {
  fontSize = fontSize || 16;
  color = color || { r: 0, g: 0, b: 0 };
  
  try {
    // Load font (try to load a common font, fallback to default)
    try {
      await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    } catch (fontError) {
      try {
        await figma.loadFontAsync({ family: "Roboto", style: "Regular" });
      } catch (fallbackError) {
        // Use default font
      }
    }
    
    const textNode = figma.createText();
    textNode.characters = text;
    textNode.x = frame.x + x;
    textNode.y = frame.y + y;
    textNode.fontSize = fontSize;
    textNode.fills = [{ type: 'SOLID', color: color }];
    
    frame.appendChild(textNode);
    return textNode;
  } catch (error) {
    console.error('Failed to add text:', error);
  }
}

// Initialize plugin
figma.ui.postMessage({ type: 'ready' });
console.log('Google Sheets Component Generator Plugin Loaded');
