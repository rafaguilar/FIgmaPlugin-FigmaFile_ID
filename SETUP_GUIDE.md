# 🚀 Setup Guide: Google Sheets Component Generator

Complete step-by-step setup instructions for the Figma plugin.

## 📋 Quick Start Checklist

- [ ] Google account with access to Google Cloud Console
- [ ] Your Google Sheet with component data
- [ ] Figma account with components ready
- [ ] Figma Desktop App installed

**Estimated setup time: 30-45 minutes**

## 🔑 Google Sheets API Setup

### Step 1: Create Google Cloud Project

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create or Select Project**
   - Click "Select a project" → "New Project"
   - Name it: "Figma Sheets Integration"
   - Click "Create"

3. **Enable Google Sheets API**
   - Go to "APIs & Services" → "Library"
   - Search for "Google Sheets API"
   - Click on it and press "Enable"

### Step 2: Create API Key

1. **Navigate to Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"

2. **Restrict API Key (Important for Security)**
   - Click on your new API key to edit it
   - Under "API restrictions": Select "Restrict key" and check "Google Sheets API"
   - Under "Application restrictions": Select "HTTP referrers" and add: `https://www.figma.com/*`
   - Click "Save"

3. **Copy Your API Key**
   - Copy the API key and save it securely
   - ⚠️ **Keep this private**

### Step 3: Prepare Your Google Sheet

1. **Share Your Sheet**
   - Open your Google Sheet
   - Click "Share" → "Change to anyone with the link"
   - Set permission to "Viewer"

2. **Get Spreadsheet ID**
   - From your sheet URL: `docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`
   - Copy the ID between `/d/` and `/edit`

## 🎨 Figma Component Setup

### Option A: Published Library Components (Recommended)

1. **Publish Components to Library**
   - Open each component file in Figma
   - Select your component
   - Right-click → "Publish to library"

2. **Get Component Keys**
   - Right-click on each published component
   - Choose "Copy/Paste as" → "Copy link"
   - Extract the key from the URL

3. **Update Configuration**
   ```javascript
   COMPONENT_LIBRARY_KEYS: {
     'Push': 'your-push-component-key',
     'Ring (En Route, On Trip)': 'your-ring-component-key',
     // ... etc
   }
   ```

### Option B: Direct File Access

1. **Prepare Component Files**
   - Create separate Figma files for each component type
   - Get file IDs from URLs

2. **Update Configuration**
   ```javascript
   SOURCE_FILE_IDS: {
     'Push': 'your-push-file-id',
     // ... etc
   }
   ```

## 💾 Plugin Installation

### Step 1: Install in Figma

1. **Open Figma Desktop App** (required)
2. **Create New Plugin**
   - Go to "Plugins" → "Development" → "New Plugin"
   - Choose "Link existing plugin"
   - Select your `manifest.json` file
3. **Test Installation**
   - Plugin should open successfully

### Step 2: Configuration

1. **Update CONFIG in code.js**
   - Add your component keys or file IDs
   - Adjust settings as needed

2. **Verify Column Mapping**
   - Make sure columns match your sheet structure

## 🧪 Testing & Usage

### Step 1: Test Connection

1. **Create Test Sheet** with 2-3 rows
2. **Open Plugin** in Figma
3. **Enter API key and spreadsheet ID**
4. **Click "Test Connection"**
5. **Should show success message**

### Step 2: Generate Files

1. **Start Small** with test data
2. **Click "Generate Figma Files"**
3. **Check Results** - new pages should appear
4. **Scale Up** to full dataset

## 🐛 Common Issues

### ❌ "API Key Invalid"
**Solutions:**
1. Double-check API key in Google Cloud Console
2. Verify Google Sheets API is enabled
3. Check API restrictions

### ❌ "Spreadsheet Not Found"
**Solutions:**
1. Verify spreadsheet ID from URL
2. Make sheet publicly readable
3. Check range matches your data

### ❌ "Components Not Copying"
**Solutions:**
1. Verify component keys are correct
2. Ensure components are published to library
3. Check library access permissions

### ❌ "Plugin Not Loading"
**Solutions:**
1. Check browser console for errors
2. Verify all files are present
3. Validate JSON syntax

## 🔧 Advanced Configuration

### File Naming Customization
```javascript
CONFIG.FILENAME_SEPARATOR = ' | ';  // Change separator
CONFIG.MAX_FILENAME_PART_LENGTH = 30;  // Limit length
```

### Component Layout
```javascript
CONFIG.COMPONENT_SPACING = 300;  // Increase spacing
CONFIG.CREATE_SEPARATE_PAGES = false;  // Single page layout
```

## ✅ Success Checklist

By the end of setup, you should have:

- [ ] Working Google Sheets API key
- [ ] Publicly accessible Google Sheet
- [ ] Published Figma components
- [ ] Installed and configured plugin
- [ ] Successful test run
- [ ] Generated pages matching sheet data

## 📞 Support

### Debug Tools
1. **Browser Console**: Press F12 in Figma
2. **Plugin Console**: Check for error messages
3. **API Testing**: Test Google Sheets API directly

### Resources
- [Figma Plugin API Docs](https://www.figma.com/plugin-docs/)
- [Google Sheets API Docs](https://developers.google.com/sheets/api)

---

**Need more help?** Check the troubleshooting section or review plugin logs for specific error messages.
